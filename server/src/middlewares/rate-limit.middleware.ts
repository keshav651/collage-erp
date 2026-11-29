import type { RequestHandler } from "express";
import { Ratelimit } from "@upstash/ratelimit";
import { redis } from "../services/redis_service.js";

// Login rate limiter
const loginRateLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, "3 m"),
  prefix: "erp:rl:login",
  analytics: false,
});

// Signup rate limiter
const signupRateLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, "15 m"),
  prefix: "erp:rl:signup",
  analytics: false,
});

// Reusable rate limiting middleware
const createRateLimitMiddleware = (
  limiter: Ratelimit,
  message: string
): RequestHandler => {
  return async (req, res, next) => {
    try {
      const identifier = req.ip;

      if (!identifier) {
        return res.status(503).json({
          success: false,
          message: "Unable to identify client",
        });
      }

      const result = await limiter.limit(identifier);

      const { success, limit, remaining, reset } = result;

      const retryAfter = Math.max(
        0,
        Math.ceil((reset - Date.now()) / 1000)
      );

      res.setHeader("X-RateLimit-Limit", limit);
      res.setHeader("X-RateLimit-Remaining", remaining);
      res.setHeader(
        "X-RateLimit-Reset",
        Math.ceil(reset / 1000)
      );

      if (!success) {
        res.setHeader("Retry-After", retryAfter);

        return res.status(429).json({
          success: false,
          message,
          retryAfter,
        });
      }

      return next();
    } catch (error) {
      console.error("Rate limiting error:", error);

      return res.status(503).json({
        success: false,
        message:
          "Authentication service temporarily unavailable",
      });
    }
  };
};

// Export Login middleware
export const loginLimiter = createRateLimitMiddleware(
  loginRateLimiter,
  "Too many login attempts. Please try again later."
);

// Export Signup middleware
export const signupLimiter = createRateLimitMiddleware(
  signupRateLimiter,
  "Too many signup attempts. Please try again later."
);
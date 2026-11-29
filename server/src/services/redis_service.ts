import { Redis } from "@upstash/redis";

export const redis = Redis.fromEnv();

export const checkRedisConnection = async () => {
  try {
    const response = await redis.ping();

    console.log("Redis response:", response);
    console.log("Redis is connected successfully");
  } catch (error) {
    console.error("Redis connection failed:", error);
    throw error;
  }
};
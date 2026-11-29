import "dotenv/config";
import { Redis } from "@upstash/redis";

const redis = Redis.fromEnv();

async function testRedis() {
  try {
    console.log("Testing Redis connection...");

    console.log(
      "URL loaded:",
      !!process.env.UPSTASH_REDIS_REST_URL
    );

    console.log(
      "Token loaded:",
      !!process.env.UPSTASH_REDIS_REST_TOKEN
    );

    const result = await redis.ping();

    console.log("Redis response:", result);
  } catch (error) {
    console.error("Redis connection failed:", error);
  }
}

testRedis();
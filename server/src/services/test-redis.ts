import { redis } from "./redis_service.js";

const testRedis = async () => {
  const result = await redis.ping();
  console.log(result);
};

testRedis().catch(console.error);


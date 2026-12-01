
import { redis } from "./redis_service.js";

// Get cached data
export const getCache = async <T>(
  key: string
): Promise<T | null> => {
  try {
    return await redis.get<T>(key);
  } catch (error) {
    console.error("Cache GET error:", key, error);
    return null;
  }
};

// Store data in cache
export const setCache = async <T>(
  key: string,
  data: T,
  ttl: number
): Promise<void> => {
  try {
    await redis.set(key, data, {
      ex: ttl,
    });
  } catch (error) {
    console.error("Cache SET error:", key, error);
  }
};

// Delete cached data
export const deleteCache = async (
  ...keys: string[]
): Promise<void> => {
  if (keys.length === 0) return;

  try {
    await redis.del(...keys);
  } catch (error) {
    console.error("Cache DELETE error:", keys, error);
  }
};

// Get cached data or fetch fresh data
export const getOrSetCache = async <T>(
  key: string,
  fetchData: () => Promise<T>,
  ttl: number
): Promise<T> => {
  const cachedData = await getCache<T>(key);

  if (cachedData !== null) {
    console.log("CACHE HIT:", key);
    return cachedData;
  }

  console.log("CACHE MISS:", key);

  const freshData = await fetchData();

  if (freshData === null || freshData === undefined) {
    return freshData;
  }

  await setCache(key, freshData, ttl);

  return freshData;
};

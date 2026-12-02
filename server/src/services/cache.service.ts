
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


export const deleteCacheByPrefix = async (
  prefix: string
): Promise<void> => {
  try {
    if (!prefix.startsWith("erp:cache:")) {
      throw new Error("Invalid cache prefix");
    }

    let cursor = "0";
    let deletedCount = 0;

    do {
      const [nextCursor, keys] = await redis.scan(cursor, {
        match: `${prefix}*`,
        count: 100,
      });

      cursor = String(nextCursor);

      if (keys.length > 0) {
        deletedCount += await redis.del(...keys);
      }
    } while (cursor !== "0");

    console.log("CACHE INVALIDATED:", prefix, deletedCount);
  } catch (error) {
    console.error("Cache prefix DELETE error:", prefix, error);
  }
};

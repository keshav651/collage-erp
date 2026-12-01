
import prisma from "../../config/prisma.js";

import { getOrSetCache } from "../../services/cache.service.js";

import { CACHE_KEYS } from "../../utils/cache-keys.js";
import { CACHE_TTL } from "../../config/cache.config.js";

export const getAllSemesters = async () => {
  return getOrSetCache(
    CACHE_KEYS.SEMESTERS.ALL,

    () =>
      prisma.semester.findMany({
        orderBy: {
          number: "asc",
        },
      }),

    CACHE_TTL.SEMESTERS
  );
};

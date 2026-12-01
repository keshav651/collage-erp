
import prisma from "../../config/prisma.js";

import {
  getOrSetCache,
  deleteCache,
} from "../../services/cache.service.js";

import { CACHE_KEYS } from "../../utils/cache-keys.js";
import { CACHE_TTL } from "../../config/cache.config.js";

interface CreateBranchInput {
  name: string;
  codePrefix: string;
}

// Create a new branch
export const createBranch = async (
  data: CreateBranchInput
) => {
  const branch = await prisma.branch.create({
    data: {
      name: data.name,
      codePrefix: data.codePrefix,
    },
  });

  // Invalidate branch cache after successful creation
  await deleteCache(CACHE_KEYS.BRANCHES.ALL);

  return branch;
};

// Get all branches
export const getAllBranches = async () => {
  return getOrSetCache(
    CACHE_KEYS.BRANCHES.ALL,

    () =>
      prisma.branch.findMany({
        orderBy: {
          name: "asc",
        },
      }),

    CACHE_TTL.BRANCHES
  );
};

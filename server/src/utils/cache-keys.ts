
export const CACHE_KEYS = {
  BRANCHES: {
    ALL: "erp:cache:branches:all",
  },

  SEMESTERS: {
    ALL: "erp:cache:semesters:all",
  },

  SUBJECTS: {
    PREFIX: "erp:cache:subjects:",

    LIST: (branchId?: string, semesterId?: string) =>
      `erp:cache:subjects:${branchId ?? "all"}:${semesterId ?? "all"}`,
  },

  TEACHERS: {
    PREFIX: "erp:cache:teachers:",

    ALL: "erp:cache:teachers:all",

    PENDING: "erp:cache:teachers:pending",

    BY_ID: (userId: string) =>
      `erp:cache:teachers:by-id:${userId}`,
  },
} as const;

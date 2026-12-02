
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
} as const;

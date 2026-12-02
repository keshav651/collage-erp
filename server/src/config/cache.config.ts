
export const CACHE_TTL = {
  BRANCHES: 60 * 60,
  SEMESTERS: 60 * 60,
  SUBJECTS: 30 * 60,

  TEACHERS: {
    ALL: 10 * 60,
    PENDING: 5 * 60,
    BY_ID: 10 * 60,
  },
} as const;

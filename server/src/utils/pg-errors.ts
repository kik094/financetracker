const PG_UNIQUE_VIOLATION = "23505";
const PG_FOREIGN_KEY_VIOLATION = "23503";

const hasCode = (error: unknown, code: string) =>
  typeof error === "object" &&
  error !== null &&
  "code" in error &&
  error.code === code;

export const isUniqueViolation = (error: unknown) =>
  hasCode(error, PG_UNIQUE_VIOLATION);

export const isForeignKeyViolation = (error: unknown) =>
  hasCode(error, PG_FOREIGN_KEY_VIOLATION);

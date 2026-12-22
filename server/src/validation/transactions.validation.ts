import { isDateString, isUuid } from "../utils/validation.js";

const AMOUNT_REGEX = /^\d{1,10}(\.\d{1,2})?$/;
const MAX_DESCRIPTION_LENGTH = 255;

type TransactionInput = {
  amount: string;
  categoryId: string;
  description: string | null;
  occurredAt: string;
};

type ValidationResult =
  { error: string; data?: never } | { error?: never; data: TransactionInput };

export const validateTransactionInput = (body: unknown): ValidationResult => {
  const { amount, categoryId, description, occurredAt } = (body ??
    {}) as Record<string, unknown>;

  const amountText =
    typeof amount === "number" || typeof amount === "string"
      ? String(amount).trim()
      : "";

  if (!AMOUNT_REGEX.test(amountText) || Number(amountText) <= 0) {
    return {
      error: "Amount must be a positive number with at most 2 decimals.",
    };
  }

  if (!isUuid(categoryId)) {
    return { error: "A valid categoryId is required." };
  }

  if (!isDateString(occurredAt)) {
    return { error: "occurredAt must be a date in YYYY-MM-DD format." };
  }

  if (
    description != null &&
    (typeof description !== "string" ||
      description.length > MAX_DESCRIPTION_LENGTH)
  ) {
    return {
      error: `Description must be text (max ${MAX_DESCRIPTION_LENGTH} characters).`,
    };
  }

  return {
    data: {
      amount: amountText,
      categoryId,
      description:
        typeof description === "string" && description.trim()
          ? description.trim()
          : null,
      occurredAt,
    },
  };
};

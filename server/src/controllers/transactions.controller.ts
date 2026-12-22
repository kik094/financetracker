import type { Request, Response } from "express";
import { pool } from "../config/database.js";
import { validateTransactionInput } from "../validation/transactions.validation.js";

export const listTransactions = async (req: Request, res: Response) => {
  const result = await pool.query(
    `SELECT t.id, t.amount, t.description, t.occurred_at,
            c.id AS category_id, c.name AS category_name, c.type
     FROM transactions t
     JOIN categories c ON c.id = t.category_id
     WHERE t.user_id = $1
     ORDER BY t.occurred_at DESC, t.created_at DESC`,
    [res.locals.userId],
  );

  return res.json({ transactions: result.rows });
};

export const createTransaction = async (req: Request, res: Response) => {
  const validation = validateTransactionInput(req.body);

  if (validation.error !== undefined) {
    return res.status(400).json({ message: validation.error });
  }

  const { amount, categoryId, description, occurredAt } = validation.data;

  const categoryResult = await pool.query(
    "SELECT name, type FROM categories WHERE id = $1 AND user_id = $2",
    [categoryId, res.locals.userId],
  );

  const category = categoryResult.rows[0];

  if (!category) {
    return res.status(400).json({ message: "Category not found." });
  }

  const result = await pool.query(
    `INSERT INTO transactions (user_id, category_id, amount, description, occurred_at)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, amount, description, occurred_at, category_id`,
    [res.locals.userId, categoryId, amount, description, occurredAt],
  );

  return res.status(201).json({
    transaction: {
      ...result.rows[0],
      category_name: category.name,
      type: category.type,
    },
  });
};

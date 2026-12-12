import type { Request, Response } from "express";
import { pool } from "../config/database.js";
import {
  isForeignKeyViolation,
  isUniqueViolation,
} from "../utils/pg-errors.js";
import { isUuid } from "../utils/validation.js";

export const listCategories = async (req: Request, res: Response) => {
  const result = await pool.query(
    `SELECT id, name, type
     FROM categories
     WHERE user_id = $1
     ORDER BY type, name`,
    [res.locals.userId],
  );

  return res.json({ categories: result.rows });
};

export const createCategory = async (req: Request, res: Response) => {
  const { name, type } = req.body ?? {};

  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ message: "Name is required." });
  }

  if (type !== "income" && type !== "expense") {
    return res.status(400).json({
      message: "Type must be 'income' or 'expense'.",
    });
  }

  try {
    const result = await pool.query(
      `INSERT INTO categories (user_id, name, type)
       VALUES ($1, $2, $3)
       RETURNING id, name, type`,
      [res.locals.userId, name.trim(), type],
    );

    return res.status(201).json({ category: result.rows[0] });
  } catch (error) {
    if (isUniqueViolation(error)) {
      return res.status(409).json({
        message: "You already have a category with this name and type.",
      });
    }

    throw error;
  }
};

export const renameCategory = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name } = req.body ?? {};

  if (!isUuid(id)) {
    return res.status(400).json({ message: "Invalid category id." });
  }

  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ message: "Name is required." });
  }

  try {
    const result = await pool.query(
      `UPDATE categories
       SET name = $1
       WHERE id = $2 AND user_id = $3
       RETURNING id, name, type`,
      [name.trim(), id, res.locals.userId],
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Category not found." });
    }

    return res.json({ category: result.rows[0] });
  } catch (error) {
    if (isUniqueViolation(error)) {
      return res.status(409).json({
        message: "You already have a category with this name and type.",
      });
    }

    throw error;
  }
};

export const deleteCategory = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!isUuid(id)) {
    return res.status(400).json({ message: "Invalid category id." });
  }

  try {
    const result = await pool.query(
      "DELETE FROM categories WHERE id = $1 AND user_id = $2",
      [id, res.locals.userId],
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Category not found." });
    }

    return res.status(204).send();
  } catch (error) {
    if (isForeignKeyViolation(error)) {
      return res.status(409).json({
        message: "This category is used by transactions and can't be deleted.",
      });
    }

    throw error;
  }
};

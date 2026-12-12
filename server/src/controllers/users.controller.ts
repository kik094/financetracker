import type { Request, Response } from "express";
import { pool } from "../config/database.js";

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { DEFAULT_CATEGORIES } from "../config/default-categories.js";

const PG_UNIQUE_VIOLATION = "23505";

const isUniqueViolation = (error: unknown) =>
  typeof error === "object" &&
  error !== null &&
  "code" in error &&
  error.code === PG_UNIQUE_VIOLATION;

export const registerUser = async (req: Request, res: Response) => {
  const { name, email, password } = req.body ?? {};

  if (!name || !email || !password) {
    return res.status(400).json({
      message: "Name, email and password are required.",
    });
  }

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return res.status(400).json({
      message: "Invalid input types.",
    });
  }

  const normalizedName = name.trim();
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedName) {
    return res.status(400).json({
      message: "Name cannot be empty.",
    });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return res.status(400).json({
      message: "Invalid email address.",
    });
  }

  if (password.length < 8) {
    return res.status(400).json({
      message: "Password must be at least 8 characters.",
    });
  }

  const existingUser = await pool.query(
    "SELECT id FROM users WHERE email = $1",
    [normalizedEmail],
  );

  if (existingUser.rows.length > 0) {
    return res.status(409).json({
      message: "Email is already registered.",
    });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, created_at`,
      [normalizedName, normalizedEmail, passwordHash],
    );

    const newUser = result.rows[0];

    for (const category of DEFAULT_CATEGORIES) {
      await client.query(
        "INSERT INTO categories (user_id, name, type) VALUES ($1, $2, $3)",
        [newUser.id, category.name, category.type],
      );
    }

    await client.query("COMMIT");

    return res.status(201).json({
      message: "User registered successfully!",
      user: newUser,
    });
  } catch (error) {
    await client.query("ROLLBACK");
    if (isUniqueViolation(error)) {
      return res.status(409).json({
        message: "Email is already registered.",
      });
    }

    throw error;
  } finally {
    client.release();
  }
};

export const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body ?? {};

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required.",
    });
  }

  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({
      message: "Invalid input types.",
    });
  }

  const normalizedEmail = email.trim().toLowerCase();

  const result = await pool.query(
    "SELECT id, name, email, password_hash FROM users WHERE email = $1",
    [normalizedEmail],
  );

  const user = result.rows[0];

  if (!user) {
    return res.status(401).json({
      message: "Invalid email or password.",
    });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password_hash);

  if (!isPasswordValid) {
    return res.status(401).json({
      message: "Invalid email or password.",
    });
  }

  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    throw new Error("JWT_SECRET is not configured.");
  }

  const token = jwt.sign({ userId: user.id }, jwtSecret, { expiresIn: "1h" });

  return res.status(200).json({
    message: "Login successful!",
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  });
};

export const getMe = async (req: Request, res: Response) => {
  const result = await pool.query(
    "SELECT id, name, email, created_at FROM users WHERE id = $1",
    [res.locals.userId],
  );

  const user = result.rows[0];

  if (!user) {
    return res.status(401).json({
      message: "User no longer exists.",
    });
  }

  return res.json({ user });
};

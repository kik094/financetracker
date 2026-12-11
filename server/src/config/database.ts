import pg from "pg";

const { Pool } = pg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: true,
  },
});

pool.on("connect", () => {
  console.log("Connected to PostgreSQL!");
});

pool.on("error", (err) => {
  console.error("Unexpected database error:", err);
});

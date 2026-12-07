import { Router } from "express";
import { pool } from "../config/database.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    await pool.query("SELECT NOW()");

    res.json({
      status: "yes maybe",
      database: "connected",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      status: "error",
      database: "disconnected",
    });
  }
});

export default router;

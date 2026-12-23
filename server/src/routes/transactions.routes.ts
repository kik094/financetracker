import { Router } from "express";
import { authenticateToken } from "../middleware/auth.middleware.js";
import {
  createTransaction,
  listTransactions,
  deleteTransaction,
  updateTransaction,
} from "../controllers/transactions.controller.js";

const router = Router();

router.use(authenticateToken);

router.get("/", listTransactions);
router.post("/", createTransaction);
router.patch("/:id", updateTransaction);
router.delete("/:id", deleteTransaction);

export default router;

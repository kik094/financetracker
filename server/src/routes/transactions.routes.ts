import { Router } from "express";
import { authenticateToken } from "../middleware/auth.middleware.js";
import {
  createTransaction,
  listTransactions,
} from "../controllers/transactions.controller.js";

const router = Router();

router.use(authenticateToken);

router.get("/", listTransactions);
router.post("/", createTransaction);

export default router;

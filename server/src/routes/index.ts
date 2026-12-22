import { Router } from "express";
import usersRouter from "./users.routes.js";
import categoriesRouter from "./categories.routes.js";
import transactionsRouter from "./transactions.routes.js";

const router = Router();

router.use("/users", usersRouter);
router.use("/categories", categoriesRouter);
router.use("/transactions", transactionsRouter);

export default router;

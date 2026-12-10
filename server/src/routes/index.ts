import { Router } from "express";
import healthRouter from "./health.routes.js";
import usersRouter from "./users.routes.js";

const router = Router();

router.use("/health", healthRouter);
router.use("/users", usersRouter);

export default router;

import { Router } from "express";
import { authenticateToken } from "../middleware/auth.middleware.js";
import { registerUser, loginUser } from "../controllers/users.controller.js";

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

export default router;

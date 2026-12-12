import { Router } from "express";
import { authenticateToken } from "../middleware/auth.middleware.js";
import {
  registerUser,
  loginUser,
  getMe,
} from "../controllers/users.controller.js";

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", authenticateToken, getMe);

export default router;

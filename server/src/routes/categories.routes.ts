import { Router } from "express";
import { authenticateToken } from "../middleware/auth.middleware.js";
import {
  listCategories,
  createCategory,
  renameCategory,
  deleteCategory,
} from "../controllers/categories.controller.js";

const router = Router();

router.use(authenticateToken);

router.get("/", listCategories);
router.post("/", createCategory);
router.patch("/:id", renameCategory);
router.delete("/:id", deleteCategory);

export default router;

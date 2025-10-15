import express from "express";
import { getClasses, getClassById, createClass, updateClass, deleteClass } from "../controllers/classController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getClasses);
router.get("/:id", getClassById);

// Admin routes
router.post("/", protect, admin, createClass);
router.put("/:id", protect, admin, updateClass);
router.delete("/:id", protect, admin, deleteClass);

export default router;

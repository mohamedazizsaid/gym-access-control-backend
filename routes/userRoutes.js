import express from "express";
import { protect, admin } from "../middleware/authMiddleware.js";
import { getUsers, getUserById, updateUser, deleteUser } from "../controllers/userController.js";

const router = express.Router();

// Admin-only routes
router.get("/", protect, admin, getUsers);           // Voir tous les users
router.get("/:id", protect, admin, getUserById);     // Voir un user par ID
router.put("/:id", protect, admin, updateUser);      // Update user
router.delete("/:id", protect, admin, deleteUser);   // Delete user

export default router;

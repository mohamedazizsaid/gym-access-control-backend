import express from "express";
import { protect, admin } from "../middleware/authMiddleware.js";
import {
  getMemberships,
  createMembership,
  updateMembership,
  deleteMembership,
  getMyMembership
} from "../controllers/membershipController.js";

const router = express.Router();

// ✅ User connecté → son abonnement uniquement
router.get("/me", protect, getMyMembership);

// ✅ Admin CRUD → tous les abonnements
router.get("/", protect, admin, getMemberships);
router.post("/", protect, admin, createMembership);
router.put("/:id", protect, admin, updateMembership);
router.delete("/:id", protect, admin, deleteMembership);

export default router;

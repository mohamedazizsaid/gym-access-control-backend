import express from "express";
import {
  createPayment,
  getPayments,
  getMyPayments,
  cancelPayment,
} from "../controllers/paymentController.js";
import { protect, admin } from "../middleware/authMiddleware.js";


const router = express.Router();

// ➕ Créer un paiement
router.post("/", protect, createPayment);

// 🔍 Voir ses paiements (user)
router.get("/me", protect, getMyPayments);

// 🔍 Voir tous les paiements (admin seulement)
router.get("/", protect, admin, getPayments);

// ❌ Annuler un paiement
router.put("/:id/cancel", protect, cancelPayment);

export default router;

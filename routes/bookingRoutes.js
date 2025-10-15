import express from "express";
import { protect, admin } from "../middleware/authMiddleware.js";
import {
  createBooking,
  getAllBookings,
  getMyBookings,
  cancelBooking
} from "../controllers/bookingController.js";

const router = express.Router();

// Member
router.post("/", protect, createBooking);
router.get("/me", protect, getMyBookings);
router.put("/:id/cancel", protect, cancelBooking);

// Admin
router.get("/", protect, admin, getAllBookings);

export default router;

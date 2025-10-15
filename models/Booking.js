import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    gymClass: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Class",
      required: true,
    },
    status: {
      type: String,
      enum: ["Réservé", "Annulé"], // 🔥 uniquement ces deux valeurs
      default: "Réservé",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);

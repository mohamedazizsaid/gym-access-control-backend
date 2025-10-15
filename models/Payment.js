import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    membership: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Membership",
    },
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking",
    },
    amount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["Payé", "En attente", "Annulé"],
      default: "Payé",
    },
    method: {
      type: String,
      enum: ["Carte", "Cash", "Virement"],
      default: "Cash",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Payment", paymentSchema);

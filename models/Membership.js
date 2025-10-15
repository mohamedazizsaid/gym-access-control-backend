// models/Membership.js
import mongoose from "mongoose";

const membershipSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // ✅ Lien avec User
      required: true,
    },
    type: {
      type: String,
      enum: ["Mensuel", "Trimestriel", "Annuel"],
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["Actif", "Expiré"],
      default: "Actif",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Membership", membershipSchema);

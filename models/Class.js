import mongoose from "mongoose";

const classSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    trainer: {
      type: String, // plus tard on peut le lier à un User coach
    },
    picture: {
      type: String, // URL ou upload (à faire après avec multer)
    },
    duration: {
      type: Number, // en minutes
      required: true,
    },
    frequency: {
      type: Number, // nombre de fois par semaine
      required: true,
    },
    price: {
      type: Number,
      required: true,
    }
  },
  { timestamps: true }
);

const GymClass = mongoose.model("Class", classSchema);
export default GymClass;

import Booking from "../models/Booking.js";
import GymClass from "../models/Class.js";

// Créer une réservation (member)
export const createBooking = async (req, res) => {
  const { gymClass } = req.body;

  try {
    // Vérifier si la classe existe
    const foundClass = await GymClass.findById(gymClass);
    if (!foundClass) {
      return res.status(404).json({ message: "Classe non trouvée" });
    }

    // Vérifier si l'user a déjà réservé cette classe (mais pas annulée)
    const existing = await Booking.findOne({
      user: req.user._id,
      gymClass,
      status: { $ne: "Annulé" }, // 🔥 ignore les réservations annulées
    });

    if (existing) {
      return res
        .status(400)
        .json({ message: "Vous avez déjà réservé cette classe" });
    }

    // Créer la réservation
    const booking = await Booking.create({
      user: req.user._id,
      gymClass,
      status: "Réservé",
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer toutes les réservations (admin only)
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("gymClass", "name trainer");
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer mes réservations (member)
export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("gymClass", "name trainer duration");
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Annuler une réservation (member)
export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user._id,
      status: { $ne: "Annulé" }, // 🔥 on ne peut pas annuler deux fois
    });

    if (!booking) {
      return res.status(404).json({ message: "Réservation introuvable ou déjà annulée" });
    }

    booking.status = "Annulé";
    await booking.save();

    res.json({ message: "Réservation annulée" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

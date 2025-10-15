import Payment from "../models/Payment.js";
import Booking from "../models/Booking.js";
import Class from "../models/Class.js";

// ➕ Créer un paiement lié à un booking
export const createPayment = async (req, res) => {
  try {
    const { booking, method } = req.body;

    // Vérifier que le booking existe
    const userBooking = await Booking.findById(booking).populate("gymClass");
    if (!userBooking) {
      return res.status(404).json({ message: "Booking non trouvé" });
    }

    // Vérifier que le booking appartient bien à l’utilisateur connecté
    if (userBooking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Accès refusé 🚫" });
    }

    // Récupérer le prix de la classe
    const gymClass = userBooking.gymClass;
    if (!gymClass) {
      return res.status(400).json({ message: "Classe introuvable pour ce booking" });
    }

    const amount = gymClass.price; // ✅ montant fixé automatiquement

    // Créer le paiement
    const payment = new Payment({
      user: req.user._id,
      booking: userBooking._id,
      membership: null, // optionnel, si tu veux lier plus tard
      amount,
      method,
      status: "Payé",
    });

    const savedPayment = await payment.save();
    res.status(201).json(savedPayment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔍 Voir tous les paiements (admin)
export const getPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate("user", "name email")
      .populate({
        path: "booking",
        populate: { path: "gymClass", select: "name price trainer" },
      });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔍 Voir ses propres paiements (user)
export const getMyPayments = async (req, res) => {
  try {
    const payments = await Payment.find({ user: req.user._id })
      .populate({
        path: "booking",
        populate: { path: "gymClass", select: "name price trainer" },
      });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ❌ Annuler un paiement
export const cancelPayment = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);
    if (!payment) return res.status(404).json({ message: "Paiement introuvable" });

    if (payment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Non autorisé" });
    }

    payment.status = "Annulé";
    await payment.save();

    res.json({ message: "Paiement annulé", payment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

import Membership from "../models/Membership.js";
import Booking from "../models/Booking.js";
import Payment from "../models/Payment.js";

// ➕ Calculer le total d’un utilisateur
export const calculateUserTotal = async (req, res) => {
  try {
    const { userId } = req.params;

    // Récupérer les memberships actifs
    const memberships = await Membership.find({ user: userId });
    const bookings = await Booking.find({ user: userId, status: "Réservé" });

    // Calcule du total (exemple: membership.price + booking.price)
    const totalMemberships = memberships.reduce((sum, m) => sum + (m.price || 0), 0);
    const totalBookings = bookings.reduce((sum, b) => sum + (b.price || 0), 0);

    const total = totalMemberships + totalBookings;

    res.json({
      userId,
      totalMemberships,
      totalBookings,
      total,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

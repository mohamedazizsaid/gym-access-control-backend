// controllers/membershipController.js
import Membership from "../models/Membership.js";

// === Admin : voir tous ===
export const getMemberships = async (req, res) => {
  try {
    const memberships = await Membership.find().populate("user", "name email");
    res.json(memberships);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get my membership (user connecté)
export const getMyMembership = async (req, res) => {
  try {
    const membership = await Membership.findOne({ user: req.user._id })
      .populate("user", "name email");

    if (!membership) {
      return res.status(404).json({ message: "Aucun abonnement trouvé" });
    }

    res.json(membership);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// === Admin : créer ===
export const createMembership = async (req, res) => {
  try {
    const membership = new Membership(req.body);
    const saved = await membership.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// === Admin : update ===
export const updateMembership = async (req, res) => {
  try {
    const updated = await Membership.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// === Admin : delete ===
export const deleteMembership = async (req, res) => {
  try {
    await Membership.findByIdAndDelete(req.params.id);
    res.json({ message: "Supprimé avec succès" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

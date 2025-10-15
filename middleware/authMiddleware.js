import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Vérifie si l’utilisateur est connecté
export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Récupération du token
      token = req.headers.authorization.split(" ")[1];

      // Vérification et décodage
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Récupération du user sans password
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res.status(401).json({ message: "Utilisateur introuvable" });
      }

      next();
    } catch (error) {
      console.error("Erreur authMiddleware:", error.message);
      return res.status(401).json({ message: "Non autorisé, token invalide" });
    }
  } else {
    return res.status(401).json({ message: "Non autorisé, pas de token" });
  }
};

// Vérifie si l’utilisateur est admin
export const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Accès refusé: réservé aux administrateurs" });
  }
};

// Vérifie si l’utilisateur est trainer
export const trainer = (req, res, next) => {
  if (req.user && req.user.role === "trainer") {
    next();
  } else {
    res.status(403).json({ message: "Accès refusé: réservé aux entraîneurs" });
  }
};

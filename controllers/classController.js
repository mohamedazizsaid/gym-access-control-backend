import GymClass from "../models/Class.js";

// Get all classes (public: members + guests)
export const getClasses = async (req, res) => {
  try {
    const classes = await GymClass.find();
    res.json(classes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get class by ID
export const getClassById = async (req, res) => {
  try {
    const gymClass = await GymClass.findById(req.params.id);
    if (!gymClass) return res.status(404).json({ message: "Class not found" });
    res.json(gymClass);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create class (admin only)
export const createClass = async (req, res) => {
  const { name, description, trainer, picture, duration, frequency, price } = req.body;

  try {
    const gymClass = await GymClass.create({
      name,
      description,
      trainer,
      picture,
      duration,
      frequency,
      price,
    });

    res.status(201).json(gymClass);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update class (admin only)
export const updateClass = async (req, res) => {
  try {
    const gymClass = await GymClass.findById(req.params.id);
    if (!gymClass) return res.status(404).json({ message: "Class not found" });

    gymClass.name = req.body.name || gymClass.name;
    gymClass.description = req.body.description || gymClass.description;
    gymClass.trainer = req.body.trainer || gymClass.trainer;
    gymClass.picture = req.body.picture || gymClass.picture;
    gymClass.duration = req.body.duration || gymClass.duration;
    gymClass.frequency = req.body.frequency || gymClass.frequency;
    gymClass.price = req.body.price || gymClass.price;

    const updated = await gymClass.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete class (admin only)
export const deleteClass = async (req, res) => {
  try {
    const gymClass = await GymClass.findById(req.params.id);
    if (!gymClass) return res.status(404).json({ message: "Class not found" });

    await gymClass.deleteOne();
    res.json({ message: "Class removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

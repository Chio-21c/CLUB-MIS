import Patron from "../models/patron.js";
import Club from "../models/club.js";

// Create a new patron and assign to a club
export const createPatron = async (req, res) => {
  try {
    const { name, email, club } = req.body;

    // optional: check if club exists
    if (club) {
      const existingClub = await Club.findById(club);
      if (!existingClub) {
        return res.status(404).json({ message: "Club not found" });
      }
    }

    const patron = new Patron({ name, email, club });
    await patron.save();

    // populate club info in response
    const populatedPatron = await Patron.findById(patron._id).populate("club", "name description");
    res.status(201).json(populatedPatron);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all patrons with their club info
export const getPatrons = async (req, res) => {
  try {
    const patrons = await Patron.find().populate("club", "name description");
    res.json(patrons);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single patron by ID
export const getPatronById = async (req, res) => {
  try {
    const patron = await Patron.findById(req.params.id).populate("club", "name description");
    if (!patron) return res.status(404).json({ message: "Patron not found" });
    res.json(patron);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update patron details or reassign club
export const updatePatron = async (req, res) => {
  try {
    const { name, email, club } = req.body;

    if (club) {
      const existingClub = await Club.findById(club);
      if (!existingClub) {
        return res.status(404).json({ message: "Club not found" });
      }
    }

    const patron = await Patron.findByIdAndUpdate(
      req.params.id,
      { name, email, club },
      { new: true }
    ).populate("club", "name description");

    if (!patron) return res.status(404).json({ message: "Patron not found" });
    res.json(patron);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete patron
export const deletePatron = async (req, res) => {
  try {
    const patron = await Patron.findByIdAndDelete(req.params.id);
    if (!patron) return res.status(404).json({ message: "Patron not found" });
    res.json({ message: "Patron deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
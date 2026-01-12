import Club from "../models/club.js";
import Patron from "../models/patron.js";

// Create a new club
export const createClub = async (req, res) => {
  try {
    const { name, description, patrons } = req.body;

    const club = new Club({
      name,
      description,
      patrons: patrons || []
    });

    await club.save();

    // Populate patron names immediately in the response
    const populatedClub = await Club.findById(club._id).populate("patrons", "name email");

    res.status(201).json(populatedClub);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all clubs with patron names
export const getClubs = async (req, res) => {
  try {
    const clubs = await Club.find().populate("patrons", "name email");
    res.json(clubs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single club by ID with patron names
export const getClubById = async (req, res) => {
  try {
    const club = await Club.findById(req.params.id).populate("patrons", "name email");
    if (!club) return res.status(404).json({ message: "Club not found" });
    res.json(club);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update club details (name, description, patrons)
export const updateClub = async (req, res) => {
  try {
    const { name, description, patrons } = req.body;

    const club = await Club.findByIdAndUpdate(
      req.params.id,
      { name, description, patrons },
      { new: true }
    ).populate("patrons", "name email");

    if (!club) return res.status(404).json({ message: "Club not found" });
    res.json(club);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete club
export const deleteClub = async (req, res) => {
  try {
    const club = await Club.findByIdAndDelete(req.params.id);
    if (!club) return res.status(404).json({ message: "Club not found" });
    res.json({ message: "Club deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
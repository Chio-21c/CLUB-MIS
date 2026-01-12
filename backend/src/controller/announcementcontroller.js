// controller/announcement.js
import Announcement from "../models/announcement.js";

export const createAnnouncement = async (req, res) => {
  try {
    const { title, message, targetRole } = req.body;
    const announcement = new Announcement({
      title,
      message,
      targetRole,
      createdBy: req.user._id,
    });
    await announcement.save();
    res.json(announcement);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getAnnouncements = async (req, res) => {
  try {
    const role = req.user.role; // patron or student
    const announcements = await Announcement.find({ targetRole: role }).sort({ createdAt: -1 });
    res.json(announcements);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
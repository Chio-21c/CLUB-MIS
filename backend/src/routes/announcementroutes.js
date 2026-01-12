// routes/announcementRoutes.js
import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import Announcement from "../models/announcement.js";

const router = Router();

// Admin posts announcements
router.post("/", requireAuth, requireRole("admin"), async (req, res) => {
  try {
    const { title, message, visibleTo } = req.body;
    const announcement = new Announcement({
      title,
      message,
      visibleTo, // "all" | "students" | "patrons"
      createdBy: req.user._id,
    });
    await announcement.save();
    res.json(announcement);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Students fetch announcements
router.get(
  "/",
  requireAuth,
  async (req, res) => {
    try {
      const role = req.user.role; // "patron" or "student"
      const announcements = await Announcement.find({
        $or: [{ visibleTo: "all" }, { visibleTo: role + "s" }],
      }).sort({ createdAt: -1 });
      res.json(announcements);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

export default router;

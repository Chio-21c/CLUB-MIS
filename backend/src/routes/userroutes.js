// src/routes/userRoutes.js
import { Router } from "express";
import { requireAuth} from "../middleware/auth.js";
import User from "../models/user.js";

const router = Router();

// Get users by role and status (Admin only)
router.get("/", requireAuth, async (req, res) => {
  try {
    const { role, status } = req.query;

    const query = {};
    if (role) query.role = role;
    if (status) query.status = status;

    const users = await User.find(query).select("name email role status");
    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Update user status (approve/reject)
router.put("/:id/status", requireAuth, async (req, res) => {
  try {
    const { status } = req.body;
    if (!["pending", "approved", "rejected"].includes(status)) {
      return res.status(400).json({ success: false, error: "Invalid status" });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).select("name email role status");

    if (!user) return res.status(404).json({ success: false, error: "User not found" });
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
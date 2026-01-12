// src/controller/dashboard.js
import Membership from "../models/membership.js";
import Club from "../models/club.js";
import Patron from "../models/patron.js"; // 👈 use Patron model instead of User

export const dashboard = async (req, res) => {
  try {
    // Total approved members
    const totalMembers = await Membership.countDocuments({ status: "approved" });

    // Total clubs
    const totalClubs = await Club.countDocuments();

    // Total patrons (real count from Patron collection)
    const totalPatrons = await Patron.countDocuments();

    // Members per club with club names
    const agg = await Membership.aggregate([
      { $match: { status: "approved" } },
      { $group: { _id: "$clubId", totalMembers: { $sum: 1 } } },
    ]);

    const clubIds = agg.map(a => a._id);
    const clubs = await Club.find({ _id: { $in: clubIds } }).select("_id name");

    const clubMap = new Map(clubs.map(c => [String(c._id), c.name]));

    const membersPerClub = agg.map(a => ({
      clubId: a._id,
      clubName: clubMap.get(String(a._id)) || "Unknown Club",
      totalMembers: a.totalMembers,
    }));

    res.json({
      totalMembers,
      totalClubs,
      totalPatrons,   // ✅ now correctly counted
      membersPerClub,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
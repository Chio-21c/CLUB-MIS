// src/controller/reportcontroller.js
import Membership from "../models/membership.js";
import Club from "../models/club.js";

// Members per Club with club name, id, and total members
export const membersPerClub = async (req, res) => {
  try {
    // Step 1: aggregate counts per clubId
    const agg = await Membership.aggregate([
      { $match: { status: "approved" } },
      {
        $group: {
          _id: "$clubId",
          totalMembers: { $sum: 1 },
        },
      },
    ]);

    // Step 2: fetch club details for those ids
    const clubIds = agg.map(a => a._id);
    const clubs = await Club.find({ _id: { $in: clubIds } }).select("_id name");

    // Step 3: merge counts with club names
    const clubMap = new Map(clubs.map(c => [String(c._id), c.name]));

    const result = agg.map(a => ({
      clubId: a._id,
      clubName: clubMap.get(String(a._id)) || "Unknown Club",
      totalMembers: a.totalMembers,
    }));

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// All Members with Clubs (already working)
export const allMembersWithClubs = async (req, res) => {
  try {
    const members = await Membership.find({ status: "approved" })
      .populate("clubId", "name description patronId")
      .select("admissionNo name className gender status clubId");

    res.json(members);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
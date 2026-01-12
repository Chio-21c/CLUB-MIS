// src/controllers/membershipController.js
import Membership from "../models/membership.js";

// Student registers for a club (no login required)
export const registerStudent = async (req, res) => {
  const { clubId, admissionNo, name, className, gender } = req.body;

  // Prevent duplicate admission numbers
  const exists = await Membership.findOne({ admissionNo, clubId });
  if (exists) {
    return res
      .status(400)
      .json({ message: "Student already registered for this club" });
  }

  const membership = await Membership.create({
    clubId,
    admissionNo,
    name,
    className,
    gender,
    status: "pending",
  });

  res.status(201).json({ message: "Registration submitted", membership });
};

// Approve membership
export const approveMembership = async (req, res) => {
  const { id } = req.params;
  const membership = await Membership.findByIdAndUpdate(
    id,
    { status: "approved" },
    { new: true }
  );
  res.json(membership);
};

// Reject membership
export const rejectMembership = async (req, res) => {
  const { id } = req.params;
  const membership = await Membership.findByIdAndUpdate(
    id,
    { status: "rejected" },
    { new: true }
  );
  res.json(membership);
};

// List approved members of a club
export const listMembers = async (req, res) => {
  const { clubId } = req.params;
  const members = await Membership.find({ clubId, status: "approved" });
  res.json(members);
};

// List pending requests
export const listPending = async (req, res) => {
  const { clubId } = req.params;
  const pending = await Membership.find({ clubId, status: "pending" });
  res.json(pending);
};
//restrictions
// src/controllers/membershipController.js
export const listmembers = async (req, res) => {
  const { clubId } = req.params;

  // Patron can only view their own club
  if (req.user.role === "patron") {
    const club = await Club.findById(clubId);
    if (!club || String(club.patronId) !== req.user.id) {
      return res.status(403).json({ message: "Not your club" });
    }
  }

  const members = await Membership.find({ clubId, status: "approved" });
  res.json(members);
};

// List all pending memberships globally (Admin only)
export const listGlobalPending = async (req, res) => {
  try {
    const { status } = req.query;
    const query = {};
    if (status) query.status = status;
    const memberships = await Membership.find(query).populate("clubId", "name");
    res.json({ success: true, memberships });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

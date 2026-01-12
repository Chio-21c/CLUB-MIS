import { Router } from "express";
import { requireAuth} from "../middleware/auth.js";
import {
  membersPerClub,
  allMembersWithClubs,
} from "../controller/reportcontroller.js";

const router = Router();

// Members per Club (admin, patron)
router.get(
  "/members-per-club",
  requireAuth,
  membersPerClub
);

// All Members with Clubs (admin, patron)
router.get(
  "/all-members",
  requireAuth,
  allMembersWithClubs
);

export default router;
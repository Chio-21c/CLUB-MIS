// src/routes/membershipRoutes.js
import { Router } from "express";
import { requireAuth} from "../middleware/auth.js";
import {
  registerStudent,
  approveMembership,
  rejectMembership,
  listMembers,
  listPending,
  listGlobalPending, // ✅ use controller instead of inline logic
} from "../controller/membershipcontroller.js";

const router = Router();

// Public route: students register without login
router.post("/", registerStudent);

// Patron/Admin routes
router.patch("/:id/approve", requireAuth, approveMembership);
router.patch("/:id/reject", requireAuth, rejectMembership);
router.get("/club/:clubId/members", requireAuth, listMembers);
router.get("/club/:clubId/pending", requireAuth, listPending);

// Global: list all memberships by status (Admin only)
router.get("/", requireAuth, listGlobalPending);

export default router;
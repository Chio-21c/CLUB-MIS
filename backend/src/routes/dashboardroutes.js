// src/routes/dashboardRoutes.js
import { Router } from "express";
import { requireAuth} from "../middleware/auth.js";
import { dashboard } from "../controller/dashboardcontroller.js"; // ✅ matches lowercase folder + file

const router = Router();

// Dashboard overview (admins)
router.get(
  "/overview",
  requireAuth,
  dashboard
);

export default router;
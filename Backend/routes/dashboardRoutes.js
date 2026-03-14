import { Router } from "express";
import { getDashboardOverview, getLeaderboard } from "../controllers/dashboardController.js";
import protect from "../middleware/authMiddleware.js";

const router = Router();

router.get("/overview", protect, getDashboardOverview);
router.get("/leaderboard", protect, getLeaderboard);

export default router;

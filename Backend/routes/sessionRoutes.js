import { Router } from "express";
import {
	createSession,
	listSessions,
	updateSessionStatus,
} from "../controllers/sessionController.js";
import protect from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", protect, listSessions);
router.post("/create", protect, createSession);
router.post("/", protect, createSession);
router.patch("/:sessionId/status", protect, updateSessionStatus);

export default router;

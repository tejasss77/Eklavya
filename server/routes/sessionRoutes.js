import { Router } from "express";
import { createSession, listSessions } from "../controllers/sessionController.js";
import protect from "../middleware/authMiddleware.js";

const router = Router();

router.route("/").get(protect, listSessions).post(protect, createSession);

export default router;

import { Router } from "express";
import { editProfile, getMyProfile, getPublicProfile } from "../controllers/profileController.js";
import protect from "../middleware/authMiddleware.js";

const router = Router();

router.get("/me", protect, getMyProfile);
router.get("/public/:userId", getPublicProfile);
router.put("/edit", protect, editProfile);

export default router;

import { Router } from "express";
import {
	createSkill,
	getSkillById,
	listFeaturedMentors,
	listSkills,
} from "../controllers/skillController.js";
import protect from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", listSkills);
router.get("/featured/mentors", listFeaturedMentors);
router.get("/:skillId", getSkillById);
router.post("/create", protect, createSkill);
router.post("/", protect, createSkill);

export default router;

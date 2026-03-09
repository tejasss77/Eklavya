import { Router } from "express";
import { createSkill, listSkills } from "../controllers/skillController.js";
import protect from "../middleware/authMiddleware.js";

const router = Router();

router.route("/").get(listSkills).post(protect, createSkill);

export default router;

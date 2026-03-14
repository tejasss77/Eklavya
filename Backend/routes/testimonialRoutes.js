import { Router } from "express";
import { createTestimonial, listTestimonials } from "../controllers/testimonialController.js";
import protect from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", listTestimonials);
router.post("/", protect, createTestimonial);

export default router;

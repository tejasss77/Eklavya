import { Router } from "express";
import { createCommunityPost, listCommunityPosts } from "../controllers/communityController.js";
import protect from "../middleware/authMiddleware.js";

const router = Router();

router.get("/posts", protect, listCommunityPosts);
router.post("/posts", protect, createCommunityPost);

export default router;

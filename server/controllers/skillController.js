import Skill from "../models/Skill.js";
import {
  MAX_SKILL_TAGS,
  SKILL_LIMITS,
  escapeRegex,
  normalizeTags,
} from "../utils/validators.js";

const createSkill = async (req, res) => {
  try {
    const { title, description, category, tags } = req.body;

    if (!title?.trim() || !description?.trim()) {
      return res.status(400).json({
        message: "Title and description are required.",
      });
    }

    if (title.trim().length > SKILL_LIMITS.title) {
      return res.status(400).json({
        message: `Title must be ${SKILL_LIMITS.title} characters or fewer.`,
      });
    }

    if (description.trim().length > SKILL_LIMITS.description) {
      return res.status(400).json({
        message: `Description must be ${SKILL_LIMITS.description} characters or fewer.`,
      });
    }

    if (category && typeof category !== "string") {
      return res.status(400).json({ message: "Category must be a string." });
    }

    if (category?.trim().length > SKILL_LIMITS.category) {
      return res.status(400).json({
        message: `Category must be ${SKILL_LIMITS.category} characters or fewer.`,
      });
    }

    const normalizedTags = normalizeTags(tags);

    if (normalizedTags.error) {
      return res.status(400).json({ message: normalizedTags.error });
    }

    if (normalizedTags.tags.length > MAX_SKILL_TAGS) {
      return res.status(400).json({
        message: `A skill can include up to ${MAX_SKILL_TAGS} tags.`,
      });
    }

    const skill = await Skill.create({
      title: title.trim(),
      description: description.trim(),
      category: category?.trim() || "",
      mentorId: req.user._id,
      tags: normalizedTags.tags,
    });

    const populatedSkill = await Skill.findById(skill._id).populate(
      "mentorId",
      "name bio major year xp learningStreak",
    );

    return res.status(201).json({ skill: populatedSkill });
  } catch (error) {
    return res.status(500).json({ message: "Server error." });
  }
};

const listSkills = async (req, res) => {
  try {
    const category = typeof req.query.category === "string" ? req.query.category.trim() : "";
    const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
    const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 10, 1), 50);
    const query = {};

    if (category) {
      query.category = new RegExp(`^${escapeRegex(category)}$`, "i");
    }

    if (search) {
      const searchRegex = new RegExp(escapeRegex(search), "i");
      query.$or = [{ title: searchRegex }, { description: searchRegex }, { tags: searchRegex }];
    }

    const total = await Skill.countDocuments(query);
    const skills = await Skill.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate("mentorId", "name bio major year xp learningStreak");

    return res.status(200).json({
      skills,
      pagination: {
        page,
        limit,
        total,
        totalPages: total === 0 ? 0 : Math.ceil(total / limit),
        hasNextPage: page * limit < total,
        hasPreviousPage: page > 1,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error." });
  }
};

export { createSkill, listSkills };

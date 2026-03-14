import mongoose from "mongoose";
import Skill from "../models/Skill.js";
import User from "../models/User.js";
import { SKILL_LEVELS, SKILL_LIMITS, escapeRegex } from "../utils/validators.js";

const createSkill = async (req, res, next) => {
  try {
    const { title, description, category, level } = req.body;

    if (!title?.trim() || !description?.trim()) {
      return res.status(400).json({ message: "Title and description are required." });
    }

    if (title.trim().length > SKILL_LIMITS.title) {
      return res
        .status(400)
        .json({ message: `Title must be ${SKILL_LIMITS.title} characters or fewer.` });
    }

    if (description.trim().length > SKILL_LIMITS.description) {
      return res
        .status(400)
        .json({ message: `Description must be ${SKILL_LIMITS.description} characters or fewer.` });
    }

    if (category !== undefined && typeof category !== "string") {
      return res.status(400).json({ message: "Category must be a string." });
    }

    if ((category || "").trim().length > SKILL_LIMITS.category) {
      return res
        .status(400)
        .json({ message: `Category must be ${SKILL_LIMITS.category} characters or fewer.` });
    }

    const normalizedLevel = String(level || "beginner").trim().toLowerCase();
    if (!SKILL_LEVELS.includes(normalizedLevel)) {
      return res.status(400).json({
        message: `Level must be one of: ${SKILL_LEVELS.join(", ")}.`,
      });
    }

    const skill = await Skill.create({
      title: title.trim(),
      description: description.trim(),
      category: (category || "").trim(),
      level: normalizedLevel,
      createdBy: req.user._id,
    });

    await User.findByIdAndUpdate(req.user._id, { $addToSet: { skillsOffered: skill._id } });

    const populatedSkill = await Skill.findById(skill._id).populate("createdBy", "name email rating");

    return res.status(201).json({ message: "Skill created successfully.", skill: populatedSkill });
  } catch (error) {
    return next(error);
  }
};

const listSkills = async (req, res, next) => {
  try {
    const category = typeof req.query.category === "string" ? req.query.category.trim() : "";
    const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
    const level = typeof req.query.level === "string" ? req.query.level.trim().toLowerCase() : "";
    const mentorId = typeof req.query.mentorId === "string" ? req.query.mentorId.trim() : "";
    const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 10, 1), 50);
    const query = {};

    if (mentorId) {
      if (!mongoose.isValidObjectId(mentorId)) {
        return res.status(400).json({ message: "mentorId must be a valid ID." });
      }

      query.createdBy = mentorId;
    }

    if (category) {
      query.category = new RegExp(`^${escapeRegex(category)}$`, "i");
    }

    if (level) {
      if (!SKILL_LEVELS.includes(level)) {
        return res.status(400).json({
          message: `Level must be one of: ${SKILL_LEVELS.join(", ")}.`,
        });
      }

      query.level = level;
    }

    if (search) {
      const searchRegex = new RegExp(escapeRegex(search), "i");
      query.$or = [{ title: searchRegex }, { description: searchRegex }, { category: searchRegex }];
    }

    const total = await Skill.countDocuments(query);
    const skills = await Skill.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate("createdBy", "name email rating sessionsCompleted");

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
    return next(error);
  }
};

const getSkillById = async (req, res, next) => {
  try {
    const { skillId } = req.params;

    if (!mongoose.isValidObjectId(skillId)) {
      return res.status(400).json({ message: "Invalid skillId." });
    }

    const skill = await Skill.findById(skillId).populate(
      "createdBy",
      "name email bio rating sessionsCompleted level xp learningStreak",
    );

    if (!skill) {
      return res.status(404).json({ message: "Skill not found." });
    }

    return res.status(200).json({ skill });
  } catch (error) {
    return next(error);
  }
};

const listFeaturedMentors = async (req, res, next) => {
  try {
    const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 6, 1), 20);

    const skills = await Skill.find({})
      .sort({ createdAt: -1 })
      .populate("createdBy", "name rating sessionsCompleted xp level")
      .lean();

    const mentorsById = new Map();

    skills.forEach((skill) => {
      const mentor = skill.createdBy;
      if (!mentor?._id) {
        return;
      }

      const mentorId = String(mentor._id);
      if (mentorsById.has(mentorId)) {
        return;
      }

      mentorsById.set(mentorId, {
        userId: mentorId,
        name: mentor.name || "Mentor",
        rating: Number(mentor.rating) || 0,
        sessionsCompleted: Number(mentor.sessionsCompleted) || 0,
        xp: Number(mentor.xp) || 0,
        level: Number(mentor.level) || 1,
        skillId: String(skill._id),
        featuredSkillTitle: skill.title,
        featuredSkillLevel: skill.level,
      });
    });

    const featuredMentors = Array.from(mentorsById.values())
      .sort((a, b) => {
        if (b.sessionsCompleted !== a.sessionsCompleted) {
          return b.sessionsCompleted - a.sessionsCompleted;
        }

        if (b.rating !== a.rating) {
          return b.rating - a.rating;
        }

        return b.xp - a.xp;
      })
      .slice(0, limit);

    return res.status(200).json({ featuredMentors });
  } catch (error) {
    return next(error);
  }
};

export { createSkill, getSkillById, listFeaturedMentors, listSkills };

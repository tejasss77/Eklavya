import User from "../models/User.js";
import mongoose from "mongoose";
import {
  PROFILE_LIMITS,
  normalizeObjectIdArray,
  sanitizeOptionalString,
} from "../utils/validators.js";

const getMyProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id)
      .populate("skillsOffered", "title description category level createdBy")
      .populate("skillsWanted", "title description category level createdBy");

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    return res.status(200).json({
      user: {
        ...user.toJSON(),
        rating: Number(user.rating) || 0,
        xp: Number(user.xp) || 0,
        level: Number(user.level) || 1,
        learningStreak: Number(user.learningStreak) || 0,
        sessionsCompleted: Number(user.sessionsCompleted) || 0,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const editProfile = async (req, res, next) => {
  try {
    const updates = {};

    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: "No profile fields were provided." });
    }

    const supportedFields = ["name", "bio", "skillsOffered", "skillsWanted"];
    const unsupported = Object.keys(req.body).filter((field) => !supportedFields.includes(field));

    if (unsupported.length > 0) {
      return res.status(400).json({
        message: `Unsupported profile fields: ${unsupported.join(", ")}.`,
      });
    }

    if (Object.prototype.hasOwnProperty.call(req.body, "name")) {
      if (!req.body.name?.trim()) {
        return res.status(400).json({ message: "Name cannot be empty." });
      }

      if (req.body.name.trim().length > PROFILE_LIMITS.name) {
        return res
          .status(400)
          .json({ message: `Name must be ${PROFILE_LIMITS.name} characters or fewer.` });
      }

      updates.name = req.body.name.trim();
    }

    const bioResult = sanitizeOptionalString(req.body.bio, PROFILE_LIMITS.bio, "Bio");
    if (!bioResult.ok) {
      return res.status(400).json({ message: bioResult.message });
    }
    if (bioResult.value !== undefined) {
      updates.bio = bioResult.value;
    }

    const offeredResult = normalizeObjectIdArray(req.body.skillsOffered, "skillsOffered");
    if (!offeredResult.ok) {
      return res.status(400).json({ message: offeredResult.message });
    }
    if (offeredResult.value !== undefined) {
      updates.skillsOffered = offeredResult.value;
    }

    const wantedResult = normalizeObjectIdArray(req.body.skillsWanted, "skillsWanted");
    if (!wantedResult.ok) {
      return res.status(400).json({ message: wantedResult.message });
    }
    if (wantedResult.value !== undefined) {
      updates.skillsWanted = wantedResult.value;
    }

    const user = await User.findByIdAndUpdate(req.user._id, { $set: updates }, { new: true })
      .populate("skillsOffered", "title description category level createdBy")
      .populate("skillsWanted", "title description category level createdBy");

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    return res.status(200).json({
      message: "Profile updated successfully.",
      user: {
        ...user.toJSON(),
        rating: Number(user.rating) || 0,
        xp: Number(user.xp) || 0,
        level: Number(user.level) || 1,
        learningStreak: Number(user.learningStreak) || 0,
        sessionsCompleted: Number(user.sessionsCompleted) || 0,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const getPublicProfile = async (req, res, next) => {
  try {
    const { userId } = req.params;

    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({ message: "Invalid userId." });
    }

    const user = await User.findById(userId)
      .select("name bio rating sessionsCompleted level xp learningStreak")
      .populate("skillsOffered", "title description category level")
      .populate("skillsWanted", "title description category level");

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    return res.status(200).json({
      user: {
        ...user.toJSON(),
        rating: Number(user.rating) || 0,
        xp: Number(user.xp) || 0,
        level: Number(user.level) || 1,
        learningStreak: Number(user.learningStreak) || 0,
        sessionsCompleted: Number(user.sessionsCompleted) || 0,
      },
    });
  } catch (error) {
    return next(error);
  }
};

export { editProfile, getMyProfile, getPublicProfile };

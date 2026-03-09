import User from "../models/User.js";
import { PROFILE_LIMITS, sanitizeOptionalString } from "../utils/validators.js";

const allowedProfileFields = ["name", "bio", "major", "year"];
const restrictedProfileFields = ["email", "password", "xp", "learningStreak"];

const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    return res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({ message: "Server error." });
  }
};

const updateUserProfile = async (req, res) => {
  try {
    const requestFields = Object.keys(req.body);

    if (requestFields.length === 0) {
      return res.status(400).json({ message: "No profile fields were provided." });
    }

    const attemptedRestrictedFields = requestFields.filter((field) =>
      restrictedProfileFields.includes(field),
    );

    if (attemptedRestrictedFields.length > 0) {
      return res.status(400).json({
        message: `These fields cannot be updated here: ${attemptedRestrictedFields.join(", ")}.`,
      });
    }

    const unsupportedFields = requestFields.filter((field) => !allowedProfileFields.includes(field));

    if (unsupportedFields.length > 0) {
      return res.status(400).json({
        message: `Unsupported profile fields: ${unsupportedFields.join(", ")}.`,
      });
    }

    const updates = {};

    if (Object.prototype.hasOwnProperty.call(req.body, "name")) {
      if (!req.body.name?.trim()) {
        return res.status(400).json({ message: "Name cannot be empty." });
      }

      if (req.body.name.trim().length > PROFILE_LIMITS.name) {
        return res.status(400).json({
          message: `Name must be ${PROFILE_LIMITS.name} characters or fewer.`,
        });
      }

      updates.name = req.body.name.trim();
    }

    for (const field of ["bio", "major", "year"]) {
      const result = sanitizeOptionalString(
        req.body[field],
        PROFILE_LIMITS[field],
        field.charAt(0).toUpperCase() + field.slice(1),
      );

      if (!result.ok) {
        return res.status(400).json({ message: result.message });
      }

      if (result.value !== undefined) {
        updates[field] = result.value;
      }
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    Object.assign(user, updates);
    await user.save();

    return res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({ message: "Server error." });
  }
};

export { getUserProfile, updateUserProfile };

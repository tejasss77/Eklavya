import mongoose from "mongoose";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i;

const PROFILE_LIMITS = Object.freeze({
  name: 100,
  bio: 500,
});

const SKILL_LIMITS = Object.freeze({
  title: 120,
  description: 2000,
  category: 80,
  level: 30,
});

const SESSION_LIMITS = Object.freeze({
  meetingLink: 500,
});

const SKILL_LEVELS = Object.freeze(["beginner", "intermediate", "advanced", "all-levels"]);
const SESSION_STATUSES = Object.freeze(["pending", "accepted", "completed", "cancelled"]);

const escapeRegex = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const isValidEmail = (email) => EMAIL_REGEX.test(String(email || "").trim());

const sanitizeOptionalString = (value, maxLength, fieldName) => {
  if (value === undefined) {
    return { ok: true };
  }

  if (value === null) {
    return { ok: true, value: "" };
  }

  if (typeof value !== "string") {
    return { ok: false, message: `${fieldName} must be a string.` };
  }

  const trimmedValue = value.trim();

  if (trimmedValue.length > maxLength) {
    return {
      ok: false,
      message: `${fieldName} must be ${maxLength} characters or fewer.`,
    };
  }

  return { ok: true, value: trimmedValue };
};

const normalizeObjectIdArray = (value, fieldName) => {
  if (value === undefined) {
    return { ok: true };
  }

  if (!Array.isArray(value)) {
    return { ok: false, message: `${fieldName} must be an array.` };
  }

  const normalized = [];

  for (const item of value) {
    if (!mongoose.isValidObjectId(item)) {
      return { ok: false, message: `Each item in ${fieldName} must be a valid id.` };
    }

    const id = String(item);
    if (!normalized.includes(id)) {
      normalized.push(id);
    }
  }

  return { ok: true, value: normalized };
};

export {
  EMAIL_REGEX,
  PROFILE_LIMITS,
  SESSION_LIMITS,
  SESSION_STATUSES,
  SKILL_LEVELS,
  SKILL_LIMITS,
  escapeRegex,
  isValidEmail,
  normalizeObjectIdArray,
  sanitizeOptionalString,
};

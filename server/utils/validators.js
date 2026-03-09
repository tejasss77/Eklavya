const EDU_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.edu$/i;

const PROFILE_LIMITS = Object.freeze({
  name: 100,
  bio: 500,
  major: 120,
  year: 50,
});

const SKILL_LIMITS = Object.freeze({
  title: 120,
  description: 2000,
  category: 60,
  tag: 30,
});

const MAX_SKILL_TAGS = 10;
const SESSION_DURATION_MS = 60 * 60 * 1000;

const isValidEduEmail = (email) => EDU_EMAIL_REGEX.test(String(email).trim());

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const normalizeTags = (tags) => {
  if (tags === undefined || tags === null) {
    return { tags: [] };
  }

  if (!Array.isArray(tags)) {
    return { error: "Tags must be an array of strings." };
  }

  const cleanedTags = [];

  for (const tag of tags) {
    if (typeof tag !== "string") {
      return { error: "Tags must be an array of strings." };
    }

    const normalizedTag = tag.trim();

    if (!normalizedTag) {
      continue;
    }

    if (normalizedTag.length > SKILL_LIMITS.tag) {
      return {
        error: `Each tag must be ${SKILL_LIMITS.tag} characters or fewer.`,
      };
    }

    if (!cleanedTags.includes(normalizedTag)) {
      cleanedTags.push(normalizedTag);
    }
  }

  if (cleanedTags.length > MAX_SKILL_TAGS) {
    return { error: `A skill can include up to ${MAX_SKILL_TAGS} tags.` };
  }

  return { tags: cleanedTags };
};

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

const sortSessionsByUpcomingFirst = (sessions) => {
  const now = Date.now();

  return [...sessions].sort((left, right) => {
    const leftTime = new Date(left.startTime).getTime();
    const rightTime = new Date(right.startTime).getTime();
    const leftIsUpcoming = leftTime >= now;
    const rightIsUpcoming = rightTime >= now;

    if (leftIsUpcoming && !rightIsUpcoming) {
      return -1;
    }

    if (!leftIsUpcoming && rightIsUpcoming) {
      return 1;
    }

    if (leftIsUpcoming && rightIsUpcoming) {
      return leftTime - rightTime;
    }

    return rightTime - leftTime;
  });
};

export {
  EDU_EMAIL_REGEX,
  MAX_SKILL_TAGS,
  PROFILE_LIMITS,
  SESSION_DURATION_MS,
  SKILL_LIMITS,
  escapeRegex,
  isValidEduEmail,
  normalizeTags,
  sanitizeOptionalString,
  sortSessionsByUpcomingFirst,
};

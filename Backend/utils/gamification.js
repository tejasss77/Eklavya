const LEVEL_XP_STEP = 300;

const getLevelFromXp = (xp) => Math.max(1, Math.floor((Number(xp) || 0) / LEVEL_XP_STEP) + 1);

const getNextLevelXp = (level) => Math.max(1, Number(level) || 1) * LEVEL_XP_STEP;

const getCurrentLevelStartXp = (level) => (Math.max(1, Number(level) || 1) - 1) * LEVEL_XP_STEP;

const updateUserLevelFromXp = (user) => {
  const safeXp = Number(user.xp) || 0;
  user.level = getLevelFromXp(safeXp);
};

const buildAwards = ({
  sessionsHosted = 0,
  sessionsAttended = 0,
  skillsListed = 0,
  rating = 0,
  learningStreak = 0,
  leaderboardRank = null,
}) => {
  const awards = [];

  if (sessionsHosted >= 1) {
    awards.push({
      key: "first-session",
      title: "First Session",
      description: "Hosted your first learning session",
    });
  }

  if (rating >= 4.5 && sessionsHosted >= 3) {
    awards.push({
      key: "top-rated",
      title: "Top Rated",
      description: "Maintained strong learner ratings",
    });
  }

  if (learningStreak >= 7) {
    awards.push({
      key: "7-day-streak",
      title: "7 Day Streak",
      description: "Active for 7 consecutive days",
    });
  }

  if (skillsListed >= 5) {
    awards.push({
      key: "5-skills",
      title: "Skill Builder",
      description: "Listed at least 5 skills",
    });
  }

  if (sessionsAttended >= 10) {
    awards.push({
      key: "10-sessions-attended",
      title: "Dedicated Learner",
      description: "Attended 10 sessions",
    });
  }

  if (leaderboardRank && leaderboardRank <= 3) {
    awards.push({
      key: "campus-leader",
      title: "Campus Leader",
      description: "Reached top 3 on leaderboard",
    });
  }

  return awards;
};

const updateLearningStreak = (user, now = new Date()) => {
  const oneDayMs = 24 * 60 * 60 * 1000;
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);

  const previous = user.lastActiveAt ? new Date(user.lastActiveAt) : null;

  if (!previous) {
    user.learningStreak = 1;
    user.lastActiveAt = now;
    return;
  }

  const prevDay = new Date(previous);
  prevDay.setHours(0, 0, 0, 0);

  const diffDays = Math.floor((today.getTime() - prevDay.getTime()) / oneDayMs);

  if (diffDays <= 0) {
    user.lastActiveAt = now;
    return;
  }

  if (diffDays === 1) {
    user.learningStreak = (Number(user.learningStreak) || 0) + 1;
  } else {
    user.learningStreak = 1;
  }

  user.lastActiveAt = now;
};

export {
  LEVEL_XP_STEP,
  buildAwards,
  getCurrentLevelStartXp,
  getLevelFromXp,
  getNextLevelXp,
  updateLearningStreak,
  updateUserLevelFromXp,
};

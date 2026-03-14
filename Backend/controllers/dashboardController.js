import Session from "../models/Session.js";
import Skill from "../models/Skill.js";
import User from "../models/User.js";
import CommunityPost from "../models/CommunityPost.js";
import {
  buildAwards,
  getCurrentLevelStartXp,
  getNextLevelXp,
  updateUserLevelFromXp,
} from "../utils/gamification.js";

const getDashboardOverview = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const [
      user,
      sessionsHosted,
      sessionsAttended,
      sessionsCompleted,
      skillsListed,
      upcomingSessions,
      leaderboardUsers,
      communityPulse,
    ] = await Promise.all([
      User.findById(userId),
      Session.countDocuments({ teacherId: userId }),
      Session.countDocuments({ learnerId: userId }),
      Session.countDocuments({
        $or: [{ teacherId: userId }, { learnerId: userId }],
        status: "completed",
      }),
      Skill.countDocuments({ createdBy: userId }),
      Session.find({
        $or: [{ teacherId: userId }, { learnerId: userId }],
        status: { $in: ["pending", "accepted"] },
      })
        .sort({ date: 1 })
        .limit(5)
        .populate("teacherId", "name")
        .populate("learnerId", "name")
        .populate("skillId", "title"),
      User.find({}).sort({ xp: -1, createdAt: 1 }).limit(10).select("name xp level"),
      CommunityPost.find({})
        .sort({ createdAt: -1 })
        .limit(10)
        .populate("authorId", "name"),
    ]);

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    user.sessionsCompleted = Number(user.sessionsCompleted) || sessionsCompleted || 0;
    updateUserLevelFromXp(user);
    await user.save();

    const leaderboard = leaderboardUsers.map((entry, index) => ({
      rank: index + 1,
      userId: String(entry._id),
      name: entry.name,
      xp: Number(entry.xp) || 0,
      level: Number(entry.level) || 1,
      isCurrentUser: String(entry._id) === String(userId),
    }));

    const leaderboardPosition = leaderboard.find((entry) => entry.isCurrentUser)?.rank || null;

    const awards = buildAwards({
      sessionsHosted,
      sessionsAttended,
      skillsListed,
      rating: Number(user.rating) || 0,
      learningStreak: Number(user.learningStreak) || 0,
      leaderboardRank: leaderboardPosition,
    });

    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - 7);

    const hostedThisWeek = await Session.countDocuments({
      teacherId: userId,
      createdAt: { $gte: weekStart },
    });

    const weeklyGoalTarget = 3;
    const weeklyGoalProgress = Math.min(Math.round((hostedThisWeek / weeklyGoalTarget) * 100), 100);

    const level = Number(user.level) || 1;
    const currentLevelStartXp = getCurrentLevelStartXp(level);
    const nextLevelXp = getNextLevelXp(level);
    const xp = Number(user.xp) || 0;
    const levelProgress = Math.max(
      0,
      Math.min(100, Math.round(((xp - currentLevelStartXp) / (nextLevelXp - currentLevelStartXp)) * 100)),
    );

    return res.status(200).json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        level,
        xp,
        learningStreak: Number(user.learningStreak) || 0,
        rating: Number(user.rating) || 0,
      },
      stats: {
        sessionsHosted,
        sessionsAttended,
        avgRating: Number(user.rating) || 0,
        skillsListed,
      },
      levelMeta: {
        level,
        xp,
        currentLevelStartXp,
        nextLevelXp,
        levelProgress,
      },
      weeklyGoal: {
        hostedThisWeek,
        target: weeklyGoalTarget,
        progress: weeklyGoalProgress,
      },
      awards,
      leaderboard,
      upcomingSessions: upcomingSessions.map((session) => {
        const isTeacher = String(session.teacherId?._id || session.teacherId) === String(userId);

        return {
          _id: session._id,
          date: session.date,
          status: session.status,
          skillTitle: session.skillId?.title || "Skill Session",
          counterpartName: isTeacher ? session.learnerId?.name : session.teacherId?.name,
        };
      }),
      communityPulse: communityPulse.map((post) => ({
        _id: post._id,
        text: post.text,
        createdAt: post.createdAt,
        authorName: post.authorId?.name || "Unknown",
      })),
    });
  } catch (error) {
    return next(error);
  }
};

const getLeaderboard = async (req, res, next) => {
  try {
    const users = await User.find({})
      .sort({ xp: -1, createdAt: 1 })
      .limit(50)
      .select("name xp level rating sessionsCompleted");

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      userId: user._id,
      name: user.name,
      xp: Number(user.xp) || 0,
      level: Number(user.level) || 1,
      rating: Number(user.rating) || 0,
      sessionsCompleted: Number(user.sessionsCompleted) || 0,
    }));

    return res.status(200).json({ leaderboard });
  } catch (error) {
    return next(error);
  }
};

export { getDashboardOverview, getLeaderboard };

import mongoose from "mongoose";
import Session from "../models/Session.js";
import Skill from "../models/Skill.js";
import User from "../models/User.js";
import Notification from "../models/Notification.js";
import { SESSION_LIMITS, SESSION_STATUSES } from "../utils/validators.js";
import { updateUserLevelFromXp } from "../utils/gamification.js";

const createSession = async (req, res, next) => {
  try {
    const { skillId, date, meetingLink } = req.body;

    if (!skillId || !date) {
      return res.status(400).json({ message: "skillId and date are required." });
    }

    if (!mongoose.isValidObjectId(skillId)) {
      return res.status(400).json({ message: "Invalid skillId." });
    }

    const skill = await Skill.findById(skillId);
    if (!skill) {
      return res.status(404).json({ message: "Skill not found." });
    }

    const teacherId = String(skill.createdBy);
    const learnerId = String(req.user._id);

    if (teacherId === learnerId) {
      return res.status(400).json({ message: "You cannot request a session for your own skill." });
    }

    const sessionDate = new Date(date);
    if (Number.isNaN(sessionDate.getTime())) {
      return res.status(400).json({ message: "date must be a valid ISO date-time." });
    }

    if (sessionDate <= new Date()) {
      return res.status(400).json({ message: "Session date must be in the future." });
    }

    if (meetingLink !== undefined && typeof meetingLink !== "string") {
      return res.status(400).json({ message: "meetingLink must be a string." });
    }

    if (String(meetingLink || "").trim().length > SESSION_LIMITS.meetingLink) {
      return res.status(400).json({
        message: `meetingLink must be ${SESSION_LIMITS.meetingLink} characters or fewer.`,
      });
    }

    const existingRequest = await Session.findOne({
      skillId,
      learnerId: req.user._id,
      teacherId: skill.createdBy,
      date: sessionDate,
      status: { $in: ["pending", "accepted"] },
    });

    if (existingRequest) {
      return res.status(409).json({ message: "A matching active session request already exists." });
    }

    const session = await Session.create({
      skillId,
      teacherId: skill.createdBy,
      learnerId: req.user._id,
      date: sessionDate,
      status: "pending",
      meetingLink: String(meetingLink || "").trim(),
    });

    const populatedSession = await Session.findById(session._id)
      .populate("skillId", "title description category level")
      .populate("teacherId", "name email rating sessionsCompleted")
      .populate("learnerId", "name email rating sessionsCompleted");

    await Notification.create({
      userId: skill.createdBy,
      type: "session",
      title: "New Session Request",
      message: `${req.user.name} requested a session on '${skill.title}'.`,
      read: false,
      actionRequired: true,
      actionMeta: {
        sessionId: session._id,
        skillId,
      },
    });

    return res.status(201).json({
      message: "Session request created successfully.",
      session: populatedSession,
    });
  } catch (error) {
    return next(error);
  }
};

const listSessions = async (req, res, next) => {
  try {
    const { role, status } = req.query;
    const query = {
      $or: [{ teacherId: req.user._id }, { learnerId: req.user._id }],
    };

    if (role) {
      if (role !== "teacher" && role !== "learner") {
        return res.status(400).json({ message: "role must be teacher or learner." });
      }

      delete query.$or;
      query[role === "teacher" ? "teacherId" : "learnerId"] = req.user._id;
    }

    if (status) {
      const normalizedStatus = String(status).trim().toLowerCase();
      if (!SESSION_STATUSES.includes(normalizedStatus)) {
        return res.status(400).json({
          message: `status must be one of: ${SESSION_STATUSES.join(", ")}.`,
        });
      }

      query.status = normalizedStatus;
    }

    const sessions = await Session.find(query)
      .sort({ date: 1 })
      .populate("skillId", "title description category level")
      .populate("teacherId", "name email rating sessionsCompleted")
      .populate("learnerId", "name email rating sessionsCompleted");

    const normalizedSessions = sessions.map((session) => {
      const payload = session.toJSON();

      if (payload.teacherId) {
        payload.teacherId.rating = Number(payload.teacherId.rating) || 0;
        payload.teacherId.sessionsCompleted = Number(payload.teacherId.sessionsCompleted) || 0;
      }

      if (payload.learnerId) {
        payload.learnerId.rating = Number(payload.learnerId.rating) || 0;
        payload.learnerId.sessionsCompleted = Number(payload.learnerId.sessionsCompleted) || 0;
      }

      return payload;
    });

    return res.status(200).json({ sessions: normalizedSessions });
  } catch (error) {
    return next(error);
  }
};

const updateSessionStatus = async (req, res, next) => {
  try {
    const { sessionId } = req.params;
    const { status } = req.body;

    if (!mongoose.isValidObjectId(sessionId)) {
      return res.status(400).json({ message: "Invalid sessionId." });
    }

    const normalizedStatus = String(status || "").trim().toLowerCase();
    if (!SESSION_STATUSES.includes(normalizedStatus)) {
      return res.status(400).json({
        message: `status must be one of: ${SESSION_STATUSES.join(", ")}.`,
      });
    }

    const session = await Session.findById(sessionId);
    if (!session) {
      return res.status(404).json({ message: "Session not found." });
    }

    const isParticipant =
      String(session.teacherId) === String(req.user._id) || String(session.learnerId) === String(req.user._id);

    if (!isParticipant) {
      return res.status(403).json({ message: "You are not allowed to update this session." });
    }

    const wasCompleted = session.status === "completed";
    const previousStatus = session.status;
    session.status = normalizedStatus;
    await session.save();

    if (!wasCompleted && normalizedStatus === "completed") {
      const [teacher, learner] = await Promise.all([
        User.findById(session.teacherId),
        User.findById(session.learnerId),
      ]);

      if (teacher) {
        teacher.sessionsCompleted = (Number(teacher.sessionsCompleted) || 0) + 1;
        teacher.xp = (Number(teacher.xp) || 0) + 120;
        updateUserLevelFromXp(teacher);
        await teacher.save();
      }

      if (learner) {
        learner.sessionsCompleted = (Number(learner.sessionsCompleted) || 0) + 1;
        learner.xp = (Number(learner.xp) || 0) + 80;
        updateUserLevelFromXp(learner);
        await learner.save();
      }
    }

    if (normalizedStatus !== previousStatus) {
      await Notification.create({
        userId: session.learnerId,
        type: "session",
        title: "Session Status Updated",
        message: `Your session request was marked as '${normalizedStatus}'.`,
        read: false,
        actionRequired: false,
        actionMeta: {
          sessionId: session._id,
          status: normalizedStatus,
        },
      });
    }

    const populatedSession = await Session.findById(session._id)
      .populate("skillId", "title description category level")
      .populate("teacherId", "name email rating sessionsCompleted")
      .populate("learnerId", "name email rating sessionsCompleted");

    return res.status(200).json({ message: "Session status updated.", session: populatedSession });
  } catch (error) {
    return next(error);
  }
};

export { createSession, listSessions, updateSessionStatus };

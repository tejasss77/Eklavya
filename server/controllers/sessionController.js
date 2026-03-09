import mongoose from "mongoose";
import Session from "../models/Session.js";
import Skill from "../models/Skill.js";
import {
  SESSION_DURATION_MS,
  sortSessionsByUpcomingFirst,
} from "../utils/validators.js";

const sessionStatuses = ["available", "booked", "completed", "canceled"];

const createSession = async (req, res) => {
  try {
    const { skillId, startTime } = req.body;

    if (!skillId || !startTime) {
      return res.status(400).json({
        message: "skillId and startTime are required.",
      });
    }

    if (!mongoose.isValidObjectId(skillId)) {
      return res.status(400).json({ message: "Invalid skillId." });
    }

    const skill = await Skill.findById(skillId);

    if (!skill) {
      return res.status(404).json({ message: "Skill not found." });
    }

    if (String(skill.mentorId) !== String(req.user._id)) {
      return res.status(403).json({
        message: "You can only create sessions for skills you mentor.",
      });
    }

    const sessionStart = new Date(startTime);

    if (Number.isNaN(sessionStart.getTime())) {
      return res.status(400).json({ message: "startTime must be a valid date." });
    }

    if (sessionStart <= new Date()) {
      return res.status(400).json({ message: "startTime must be in the future." });
    }

    const sessionEnd = new Date(sessionStart.getTime() + SESSION_DURATION_MS);
    const candidateSessions = await Session.find({
      mentorId: req.user._id,
      status: { $in: ["available", "booked"] },
      startTime: {
        $gt: new Date(sessionStart.getTime() - SESSION_DURATION_MS),
        $lt: new Date(sessionStart.getTime() + SESSION_DURATION_MS),
      },
    });

    const overlappingSession = candidateSessions.find((existingSession) => {
      const existingStart = new Date(existingSession.startTime);
      const existingEnd = new Date(existingStart.getTime() + SESSION_DURATION_MS);
      return existingStart < sessionEnd && existingEnd > sessionStart;
    });

    if (overlappingSession) {
      return res.status(400).json({
        message: "This session overlaps with another active session for the mentor.",
      });
    }

    const session = await Session.create({
      skillId,
      mentorId: req.user._id,
      startTime: sessionStart,
    });

    const populatedSession = await Session.findById(session._id)
      .populate("skillId", "title description category tags")
      .populate("mentorId", "name bio major year");

    return res.status(201).json({ session: populatedSession });
  } catch (error) {
    return res.status(500).json({ message: "Server error." });
  }
};

const listSessions = async (req, res) => {
  try {
    const { role, status } = req.query;
    const query = {};

    if (status) {
      if (!sessionStatuses.includes(status)) {
        return res.status(400).json({ message: "Invalid session status filter." });
      }

      query.status = status;
    }

    if (role) {
      if (role !== "mentor" && role !== "mentee") {
        return res.status(400).json({ message: "role must be mentor or mentee." });
      }

      query[role === "mentor" ? "mentorId" : "menteeId"] = req.user._id;
    } else {
      query.$or = [{ mentorId: req.user._id }, { menteeId: req.user._id }];
    }

    const sessions = await Session.find(query)
      .populate("skillId", "title description category tags")
      .populate("mentorId", "name bio major year")
      .populate("menteeId", "name bio major year");

    return res.status(200).json({
      sessions: sortSessionsByUpcomingFirst(sessions),
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error." });
  }
};

export { createSession, listSessions };

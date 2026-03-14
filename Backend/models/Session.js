import mongoose from "mongoose";
import { SESSION_LIMITS, SESSION_STATUSES } from "../utils/validators.js";

const sessionSchema = new mongoose.Schema(
  {
    skillId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Skill",
      required: true,
      index: true,
    },
    teacherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    learnerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    date: {
      type: Date,
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: SESSION_STATUSES,
      default: "pending",
    },
    meetingLink: {
      type: String,
      trim: true,
      maxlength: SESSION_LIMITS.meetingLink,
      default: "",
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  },
);

sessionSchema.index({ teacherId: 1, date: 1 });
sessionSchema.index({ learnerId: 1, date: 1 });

sessionSchema.virtual("mentorId").get(function mentorId() {
  return this.teacherId;
});

sessionSchema.virtual("mentorId").set(function setMentorId(value) {
  this.teacherId = value;
});

sessionSchema.virtual("menteeId").get(function menteeId() {
  return this.learnerId;
});

sessionSchema.virtual("menteeId").set(function setMenteeId(value) {
  this.learnerId = value;
});

sessionSchema.virtual("startTime").get(function startTime() {
  return this.date;
});

sessionSchema.virtual("startTime").set(function setStartTime(value) {
  this.date = value;
});

export default mongoose.model("Session", sessionSchema);

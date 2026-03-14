import mongoose from "mongoose";
import { SKILL_LEVELS, SKILL_LIMITS } from "../utils/validators.js";

const skillSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: SKILL_LIMITS.title,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: SKILL_LIMITS.description,
    },
    category: {
      type: String,
      trim: true,
      maxlength: SKILL_LIMITS.category,
      default: "",
    },
    level: {
      type: String,
      enum: SKILL_LEVELS,
      default: "beginner",
      lowercase: true,
      trim: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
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

skillSchema.index({ category: 1, createdAt: -1 });
skillSchema.index({ createdBy: 1, createdAt: -1 });

skillSchema.virtual("mentorId").get(function mentorId() {
  return this.createdBy;
});

skillSchema.virtual("mentorId").set(function setMentorId(value) {
  this.createdBy = value;
});

export default mongoose.model("Skill", skillSchema);

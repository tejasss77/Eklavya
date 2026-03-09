import mongoose from "mongoose";
import { MAX_SKILL_TAGS, SKILL_LIMITS } from "../utils/validators.js";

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
    mentorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    tags: {
      type: [String],
      default: [],
      validate: {
        validator(tags) {
          return tags.length <= MAX_SKILL_TAGS;
        },
        message: `A skill can include up to ${MAX_SKILL_TAGS} tags.`,
      },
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

export default mongoose.model("Skill", skillSchema);

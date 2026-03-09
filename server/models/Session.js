import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema(
  {
    skillId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Skill",
      required: true,
      index: true,
    },
    mentorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    menteeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true,
    },
    startTime: {
      type: Date,
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ["available", "booked", "completed", "canceled"],
      default: "available",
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

sessionSchema.index({ mentorId: 1, startTime: 1 });
sessionSchema.index({ menteeId: 1, startTime: 1 });

export default mongoose.model("Session", sessionSchema);

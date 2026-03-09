import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { EDU_EMAIL_REGEX, PROFILE_LIMITS } from "../utils/validators.js";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: PROFILE_LIMITS.name,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: EDU_EMAIL_REGEX,
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },
    bio: {
      type: String,
      trim: true,
      maxlength: PROFILE_LIMITS.bio,
      default: "",
    },
    major: {
      type: String,
      trim: true,
      maxlength: PROFILE_LIMITS.major,
      default: "",
    },
    year: {
      type: String,
      trim: true,
      maxlength: PROFILE_LIMITS.year,
      default: "",
    },
    xp: {
      type: Number,
      default: 0,
      min: 0,
    },
    learningStreak: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(doc, ret) {
        delete ret.password;
        delete ret.__v;
        return ret;
      },
    },
  },
);

userSchema.pre("save", async function hashPassword(next) {
  if (!this.isModified("password")) {
    return next();
  }

  this.password = await bcrypt.hash(this.password, 12);
  return next();
});

userSchema.methods.matchPassword = function matchPassword(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model("User", userSchema);

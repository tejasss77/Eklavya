import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";
import { PROFILE_LIMITS, isValidEmail } from "../utils/validators.js";
import { updateLearningStreak, updateUserLevelFromXp } from "../utils/gamification.js";

const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ message: "Name, email, and password are required." });
    }

    if (name.trim().length > PROFILE_LIMITS.name) {
      return res
        .status(400)
        .json({ message: `Name must be ${PROFILE_LIMITS.name} characters or fewer.` });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Please provide a valid email address." });
    }

    if (String(password).length < 8) {
      return res.status(400).json({ message: "Password must be at least 8 characters long." });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({ message: "An account with that email already exists." });
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      rating: 0,
      xp: 0,
      level: 1,
      learningStreak: 1,
      lastActiveAt: new Date(),
      sessionsCompleted: 0,
    });

    return res.status(201).json({
      message: "Registration successful.",
      token: generateToken(user._id),
      user,
    });
  } catch (error) {
    return next(error);
  }
};

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email?.trim() || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail }).select("+password");

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const passwordMatches = await user.matchPassword(password);

    if (!passwordMatches) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const safeUser = await User.findById(user._id);

    if (safeUser) {
      updateLearningStreak(safeUser);
      updateUserLevelFromXp(safeUser);
      await safeUser.save();
    }

    return res.status(200).json({
      message: "Login successful.",
      token: generateToken(user._id),
      user: safeUser || user,
    });
  } catch (error) {
    return next(error);
  }
};

export { loginUser, registerUser };

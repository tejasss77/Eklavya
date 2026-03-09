import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";
import { PROFILE_LIMITS, isValidEduEmail } from "../utils/validators.js";

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({
        message: "Name, email, and password are required.",
      });
    }

    if (name.trim().length > PROFILE_LIMITS.name) {
      return res.status(400).json({
        message: `Name must be ${PROFILE_LIMITS.name} characters or fewer.`,
      });
    }

    if (!isValidEduEmail(email)) {
      return res.status(400).json({
        message: "Use a valid .edu email address.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters long.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(400).json({ message: "An account with that email already exists." });
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
    });

    return res.status(201).json({
      token: generateToken(user._id),
      user,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "An account with that email already exists." });
    }

    return res.status(500).json({ message: "Server error." });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email?.trim() || !password) {
      return res.status(400).json({
        message: "Email and password are required.",
      });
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

    if (!safeUser) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    return res.status(200).json({
      token: generateToken(user._id),
      user: safeUser,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error." });
  }
};

export { loginUser, registerUser };

import Testimonial from "../models/Testimonial.js";

const listTestimonials = async (req, res, next) => {
  try {
    const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 6, 1), 20);

    const testimonials = await Testimonial.find({ approved: true })
      .sort({ createdAt: -1 })
      .limit(limit)
      .select("authorName text rating createdAt");

    return res.status(200).json({ testimonials });
  } catch (error) {
    return next(error);
  }
};

const createTestimonial = async (req, res, next) => {
  try {
    const { text, rating } = req.body;

    if (!text?.trim()) {
      return res.status(400).json({ message: "Testimonial text is required." });
    }

    if (text.trim().length > 500) {
      return res.status(400).json({ message: "Testimonial text must be 500 characters or fewer." });
    }

    const normalizedRating = Number(rating);
    if (!Number.isFinite(normalizedRating) || normalizedRating < 1 || normalizedRating > 5) {
      return res.status(400).json({ message: "rating must be a number between 1 and 5." });
    }

    const testimonial = await Testimonial.create({
      authorId: req.user._id,
      authorName: req.user.name,
      text: text.trim(),
      rating: Math.round(normalizedRating),
      approved: true,
    });

    return res.status(201).json({
      message: "Testimonial created successfully.",
      testimonial,
    });
  } catch (error) {
    return next(error);
  }
};

export { createTestimonial, listTestimonials };

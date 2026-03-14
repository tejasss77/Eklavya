import CommunityPost from "../models/CommunityPost.js";

const listCommunityPosts = async (req, res, next) => {
  try {
    const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 25, 1), 100);

    const posts = await CommunityPost.find({})
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate("authorId", "name level");

    return res.status(200).json({
      posts: posts.map((post) => ({
        _id: post._id,
        text: post.text,
        createdAt: post.createdAt,
        author: {
          _id: post.authorId?._id,
          name: post.authorId?.name || "Unknown",
          level: Number(post.authorId?.level) || 1,
        },
      })),
    });
  } catch (error) {
    return next(error);
  }
};

const createCommunityPost = async (req, res, next) => {
  try {
    const { text } = req.body;

    if (!text?.trim()) {
      return res.status(400).json({ message: "Post text is required." });
    }

    if (text.trim().length > 500) {
      return res.status(400).json({ message: "Post text must be 500 characters or fewer." });
    }

    const post = await CommunityPost.create({
      authorId: req.user._id,
      text: text.trim(),
    });

    const populated = await CommunityPost.findById(post._id).populate("authorId", "name level");

    return res.status(201).json({
      message: "Post published.",
      post: {
        _id: populated._id,
        text: populated.text,
        createdAt: populated.createdAt,
        author: {
          _id: populated.authorId?._id,
          name: populated.authorId?.name || "Unknown",
          level: Number(populated.authorId?.level) || 1,
        },
      },
    });
  } catch (error) {
    return next(error);
  }
};

export { createCommunityPost, listCommunityPosts };

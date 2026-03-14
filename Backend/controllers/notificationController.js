import mongoose from "mongoose";
import Notification from "../models/Notification.js";

const listNotifications = async (req, res, next) => {
  try {
    const type = typeof req.query.type === "string" ? req.query.type.trim().toLowerCase() : "";
    const validTypes = ["session", "community", "system"];

    const query = { userId: req.user._id };

    if (type) {
      if (!validTypes.includes(type)) {
        return res.status(400).json({ message: "Invalid notification type." });
      }
      query.type = type;
    }

    const notifications = await Notification.find(query).sort({ createdAt: -1 }).limit(100);

    return res.status(200).json({
      notifications,
      unreadCount: notifications.filter((notification) => !notification.read).length,
    });
  } catch (error) {
    return next(error);
  }
};

const markNotificationRead = async (req, res, next) => {
  try {
    const { notificationId } = req.params;

    if (!mongoose.isValidObjectId(notificationId)) {
      return res.status(400).json({ message: "Invalid notification id." });
    }

    const notification = await Notification.findOneAndUpdate(
      { _id: notificationId, userId: req.user._id },
      { $set: { read: true } },
      { new: true },
    );

    if (!notification) {
      return res.status(404).json({ message: "Notification not found." });
    }

    return res.status(200).json({ message: "Notification marked as read.", notification });
  } catch (error) {
    return next(error);
  }
};

const markAllNotificationsRead = async (req, res, next) => {
  try {
    await Notification.updateMany({ userId: req.user._id, read: false }, { $set: { read: true } });
    return res.status(200).json({ message: "All notifications marked as read." });
  } catch (error) {
    return next(error);
  }
};

export { listNotifications, markAllNotificationsRead, markNotificationRead };

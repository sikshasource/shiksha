import Notification from "../models/Notification.js";

// GET ALL NOTIFICATIONS
export const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find().sort({ createdAt: -1 });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE NOTIFICATION
export const createNotification = async (req, res) => {
  try {
    const { title, message, type, targetAudience, targetRoles, targetUsers, scheduledAt } = req.body;

    if (!title || !message) {
      return res.status(400).json({ message: "Title and message are required." });
    }

    const notification = await Notification.create({
      title,
      message,
      type: type || "announcement",
      targetAudience: targetAudience || "all",
      targetRoles: targetRoles || [],
      targetUsers: targetUsers || [],
      status: scheduledAt ? "scheduled" : "sent",
      scheduledAt: scheduledAt || null,
      sentAt: scheduledAt ? null : new Date(),
    });

    res.status(201).json(notification);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// SEND NOTIFICATION
export const sendNotification = async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      { status: "sent", sentAt: new Date() },
      { new: true }
    );
    if (!notification) return res.status(404).json({ message: "Notification not found" });
    res.json(notification);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE NOTIFICATION
export const deleteNotification = async (req, res) => {
  try {
    const notification = await Notification.findByIdAndDelete(req.params.id);
    if (!notification) return res.status(404).json({ message: "Notification not found" });
    res.json({ message: "Notification deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// 📌 Get notifications for logged-in user
const getNotifications = async (req, res) => {
  try {
    const userId = req.user.id;

    const notifications = await prisma.notifications.findMany({
      where: { user_id: userId, deleted_at: null },
      orderBy: { created_at: 'desc' },
    });

    res.json({ success: true, notifications });
  } catch (error) {
    console.error("Error fetching notifications:", error);
    res.status(500).json({ success: false, message: "Error fetching notifications" });
  }
};

// 📌 Mark all notifications as read
const markAsRead = async (req, res) => {
  try {
    const userId = req.user.id;

    await prisma.notifications.updateMany({
      where: { user_id: userId, read: false },
      data: { read: true },
    });

    res.json({ success: true, message: "Notifications marked as read" });
  } catch (error) {
    console.error("Error marking notifications:", error);
    res.status(500).json({ success: false, message: "Error updating notifications" });
  }
};

// 📌 Create Payment notification
const createPaymentNotification = async (req, res) => {
  try {
    const userId = req.user.id;  // ✅ Extracted from token

    if (!userId) {
      return res.status(400).json({ error: "userId missing in token" });
    }

    const notification = await prisma.notifications.create({
      data: {
        user_id: userId,
        type: "PAYMENT",
        title: "Payment Successful",
        message: "Payment of ₹200 received successfully!",
        related_id: null,
        related_type: "PAYMENT",
      },
    });

    res.json({ success: true, notification });
  } catch (error) {
    console.error("Error creating payment notification:", error);
    res.status(500).json({ error: error.message });
  }
};
// 📌 Create Course notification
// controllers/notifications/notificationsController.js

const createCourseAddedNotification = async (req, res) => {
  try {
    const userId = req.user?.id; // from authMiddleware
    const { courseId } = req.body;

    if (!userId || !courseId) {
      return res.status(400).json({ success: false, message: "userId and courseId required" });
    }

    const notification = await prisma.notifications.create({
      data: {
        user_id: userId,
        type: "COURSE",
        title: "New Course Added",
        message: `A new course with ID ${courseId} has been added to your dashboard.`,
        related_id: courseId,
        related_type: "COURSE",
      },
    });

    return res.json({ success: true, notification });
  } catch (error) {
    console.error("Error creating course notification:", error);
    return res.status(500).json({ success: false, message: "Error creating notification" });
  }
};

const createQuizAddedNotification = async (req, res) => {
  try {
    const { userId, title, message, related_id } = req.body;

    if (!userId || !title || !message) {
      return res.status(400).json({ message: "userId, title, and message are required" });
    }

    const notification = await prisma.notifications.create({
      data: {
        user_id: userId,
        type: "QUIZ",
        title,
        message,
        related_id,
        related_type: "QUIZ",
      },
    });

    res.status(201).json({ success: true, notification });
  } catch (error) {
    console.error("createQuizAddedNotification error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
const createNewLaunchNotification = async (req, res) => {
  try {
    const { userId, title, message, related_id } = req.body;

    if (!userId || !title || !message) {
      return res.status(400).json({ message: "userId, title, and message are required" });
    }

    const notification = await prisma.notifications.create({
      data: {
        user_id: userId,
        type: "SYSTEM",   // since it's a system / new feature launch
        title,
        message,
        related_id,
        related_type: "SYSTEM",
      },
    });

    res.status(201).json({ success: true, notification });
  } catch (error) {
    console.error("createNewLaunchNotification error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  getNotifications,
  markAsRead,
  createPaymentNotification,
  createCourseAddedNotification,
  createQuizAddedNotification,
  createNewLaunchNotification,
};


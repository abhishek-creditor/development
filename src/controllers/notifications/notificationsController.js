const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');
const e = require('express');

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
    return errorResponse(res, 500, "Error fetching notifications");
  }
};


const markAsRead = async (req, res) => {
  try {
    const userId = req.user.id;

    await prisma.notifications.updateMany({
      where: { user_id: userId, read: false },
      data: { read: true },
    });

    return successResponse(res, 200, messages.NOTIFICATIONS_MARKED_READ);
  } catch (error) {
    console.error("Error marking notifications:", error);
    return errorResponse(res, 500, "Error marking notifications as read");
  }
};
const createPaymentNotification = async (req, res) => {
  try {
    const userId = req.user.id;  

    if (!userId) {
    return errorResponse(res, 400, "User ID is required");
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


const createCourseAddedNotificationInternal = async (userId, courseId) => {
  if (!userId || !courseId) {
    throw new Error("User ID and Course ID are required");
  }

  return await prisma.notifications.create({
    data: {
      user_id: userId,
      type: "COURSE",
      title: "New Course Added",
      message: `A new course with ID ${courseId} has been added to your dashboard.`,
      related_id: courseId,
      related_type: "COURSE",
    },
  });
};

// Optional: keep your API route handler
const createCourseAddedNotification = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { courseId } = req.body;
    const notification = await createCourseAddedNotificationInternal(userId, courseId);
    return res.json({ success: true, notification });
  } catch (error) {
    console.error("Error creating course notification:", error);
    return errorResponse(res, 500, "Failed to create course notification");
  }
};

const createQuizAddedNotificationInternal = async (userId, quizId) => {
  try {
    if (!userId || !quizId) {
      throw new Error("User ID and Quiz ID are required");
    }

    const notification = await prisma.notifications.create({
      data: {
        user_id: userId,
        type: "QUIZ",
        title: "New Quiz Added",
        message: `A new quiz with ID ${quizId} has been added to your dashboard.`,
        related_id: quizId,
        related_type: "QUIZ",
      },
    });

    return notification;
  } catch (error) {
    console.error("Error creating quiz notification:", error);
    throw error;
  }
};

// API ENDPOINT version (uses req, res)
const createQuizAddedNotification = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { quizId } = req.body;

    const notification = await createQuizAddedNotificationInternal(userId, quizId);

    return res.json({ success: true, notification });
  } catch (error) {
    console.error("Error creating quiz notification:", error);
    return errorResponse(res, 500, "Failed to create quiz notification");
  }
};

const createSystemNotification = async (req, res) => {
  try {
    const userId = req.user.id; 

    const notification = await prisma.notifications.create({
      data: {
        title: "System Alert",
        message: "System update: New features are now live!",
        type: "system",
        user: {
          connect: { id: userId }
        }
      }
    });

    return res.status(201).json({
      success: true,
      message: "System notification created successfully",
      data: notification
    });
  } catch (error) {
    console.error("Error creating system notification:", error);
    return errorResponse(res, 500, "Failed to create system notification");
  }
};
module.exports = {
  getNotifications,
  markAsRead,
  createPaymentNotification,
  createSystemNotification,
  createCourseAddedNotificationInternal,
  createCourseAddedNotification,
  createQuizAddedNotification,
  createQuizAddedNotificationInternal,
};


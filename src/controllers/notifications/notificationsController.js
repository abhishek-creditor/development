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


const createCourseAddedNotification = async (req, res) => {
  try {
    const userId = req.user?.id; 
    const { courseId } = req.body;

    if (!userId || !courseId) {
      return errorResponse(res, 400, "User ID and Course ID are required");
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
    return errorResponse(res, 500, "Failed to create course notification");
  }
};

const createQuizAddedNotification = async (req, res) => {
  try {
     const userId = req.user.id;  
    const notification = await prisma.notifications.create({
      data: {
        user_id: userId,  // replace with real user_id
        title: "New Quiz Available",
        message: "You have a new quiz available in your course.",
        type: "quiz",
      },
    });

    return res.status(201).json({
      success: true,
      message: "Quiz notification created successfully",
      data: notification,
    });
  } catch (error) {
    console.error("Error creating quiz notification:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create quiz notification",
      error: error.message,
    });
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
  createCourseAddedNotification,
  createQuizAddedNotification,
  createSystemNotification,
};


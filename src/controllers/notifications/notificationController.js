 const prisma = require('../../config/prismaClient');
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');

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
    return errorResponse(res, 500, messages.ERROR_FETCH_NOTIFICATIONS)  ;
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
    return errorResponse(res, 500, messages.ERROR_MARK_READ);
  }
};
const createPaymentNotification = async (req, res) => {
  try {
    const userId = req.user.id;  

    if (!userId) {
      return errorResponse(res, 400, messages.ERROR_USER_ID_REQUIRED);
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

// API: create course notification for ALL users
const createCourseAddedNotification = async (req, res) => {
  try {
    const { courseId } = req.body;

    if (!courseId) {
      return errorResponse(res, 400, "Course ID is required");
    }
    const users = await prisma.users.findMany({
      where: { deleted_at: null }, 
      select: { id: true }
    });

    
    const notifications = await Promise.all(
      users.map(user => createCourseAddedNotificationInternal(user.id, courseId))
    );

    return successResponse(res, { notifications }, "Notifications created for all users");

  } catch (error) {
    console.error("Error creating course notifications:", error);
    return errorResponse(res, 500, messages.ERROR_CREATE_COURSE_NOTIFICATION);
  }
};
const createModulePublishedNotificationInternal = async (courseId, moduleId) => {
  try {
    // Step 1: Get all enrolled users for the course
    const enrollments = await prisma.user_course_access.findMany({
      where: { course_id: courseId },
      select: { user_id: true },
    });

    if (enrollments.length > 0) {
      // Step 2: Get module info
      const module = await prisma.modules.findUnique({
        where: { id: moduleId },
        select: { title: true },
      });

      // Step 3: Create notification data for ALL enrolled users
      const notificationsData = enrollments.map((enroll) => ({
        user_id: enroll.user_id,
        title: "New Module Published",
        message: `A new module "${module.title}" has been published in your course.`,
        type: "module",
        related_id: moduleId,
        related_type: "module"
      }));

      // Step 4: Insert all notifications in one go
      await prisma.notifications.createMany({
        data: notificationsData,
        skipDuplicates: true, // optional (avoid duplicate notifications)
      });

      console.log(` Notifications sent to ${enrollments.length} enrolled users`);
    }
  } catch (error) {
    console.error(" Error creating module published notifications:", error);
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
const createQuizAddedNotification = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { quizId } = req.body;

    const notification = await createQuizAddedNotificationInternal(userId, quizId);

    return res.json({ success: true, notification });
  } catch (error) {
    console.error("Error creating quiz notification:", error);
    return errorResponse(res, 500, messages.ERROR_CREATE_QUIZ_NOTIFICATION);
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
    return errorResponse(res, 500, messages.ERROR_CREATE_SYSTEM_NOTIFICATION);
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
  createModulePublishedNotificationInternal,
};
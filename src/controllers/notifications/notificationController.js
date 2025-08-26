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
const createCourseAddedNotificationInternal = async (courseId) => {
  try {
    // 1. Get all users from users table
    const users = await prisma.users.findMany({
      select: { id: true }
    });

    if (users.length > 0) {
      // 2. Get course info
      const course = await prisma.courses.findUnique({
        where: { id: courseId },
        select: { title: true }
      });

      // 3. Prepare notifications
      const notificationsData = users.map((user) => ({
        user_id: user.id,
        title: "New Course Added",
        message: `A new course "${course.title}" has been created.`,
        type: "course",
        related_id: courseId,
        related_type: "course"
      }));

      // 4. Bulk insert notifications
      await prisma.notifications.createMany({
        data: notificationsData,
        skipDuplicates: true
      });

      console.log(`Notifications sent to ${users.length} users`);
    }
  } catch (error) {
    console.error(" Error creating course added notifications:", error);
  }
};
const createModulePublishedNotificationInternal = async (courseId, moduleId) => {
  try {
    // 1. Get enrolled users for this course
    const enrollments = await prisma.user_course_access.findMany({
      where: { course_id: courseId },
      select: { user_id: true },
    });

    if (!enrollments || enrollments.length === 0) {
      console.log(" No enrolled users found, no notifications sent.");
      return;
    }

    // 2. Get module details
    const module = await prisma.modules.findUnique({
      where: { id: moduleId },
      select: { title: true, module_status: true },
    });

    if (!module) {
      console.log(" Module not found, skipping notifications.");
      return;
    }

    if (module.module_status.toLowerCase() !== "published") {
      console.log(" Module is not published, skipping notifications.");
      return;
    }

    // 3. Build notifications for all enrolled users
    const notificationsData = enrollments.map((enroll) => ({
      user_id: enroll.user_id,
      title: "New Module Published",
      message: `A new module "${module.title}" has been published in your course.`,
      type: "MODULE",
      related_id: moduleId,
      related_type: "MODULE",
      created_at: new Date(),   
      updated_at: new Date(),
    }));

    
    const result = await prisma.notifications.createMany({
      data: notificationsData,
      skipDuplicates: true,
    });

    console.log(` ${result.count} notifications created for ${enrollments.length} enrolled users (Module: ${moduleId})`);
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

const createTicketReplyNotificationInternal = async (ticketId, userId) => {
  try {
    const notification = await prisma.notifications.create({
      data: {
        user_id: userId,
        type: "TICKET",
        title: "New Ticket Reply",
        message: `Good news! Our support team has replied to your ticket. Check it out and let us know if you need more help.`,
        related_id: ticketId,
        related_type: "TICKET",
      },
    });

    console.log(" Ticket reply notification created:", notification);
    
    console.log(`Notification added for user ${userId}, Ticket ID: ${ticketId}`); 

    return notification;
  } catch (error) {
    console.error(" Error creating ticket reply notification:", error);
    throw error;
  }
};


module.exports = {
  getNotifications,
  markAsRead,
  createPaymentNotification,
  createSystemNotification,
  createCourseAddedNotificationInternal,
  createQuizAddedNotification,
  createQuizAddedNotificationInternal,
  createModulePublishedNotificationInternal,
  createTicketReplyNotificationInternal
};
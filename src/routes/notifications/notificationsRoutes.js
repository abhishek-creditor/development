const express = require("express");
const router = express.Router();
const {
  getNotifications,
  markAsRead,
  createPaymentNotification,
  createCourseAddedNotification,
  createQuizAddedNotification,
  createNewLaunchNotification
} = require("../../controllers/notifications/notificationsController");

const { verifyToken } = require("../../middleware/authMiddleware");

router.get("/",verifyToken, getNotifications);


router.put("/mark-as-read",verifyToken, markAsRead);


router.post("/payment", verifyToken,createPaymentNotification);


router.post("/course",verifyToken, createCourseAddedNotification);


router.post("/quiz", verifyToken,createQuizAddedNotification);


router.post("/system",verifyToken, createNewLaunchNotification);

module.exports = router;

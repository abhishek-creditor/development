// src/routes/Learner/LearnerRoute.js
const express = require('express');
const router = express.Router();
const userController = require('../../controllers/user/userController');
const { verifyToken } = require('../../middleware/authMiddleware');

// Password management route
router.put('/update-password', verifyToken, userController.updatePassword);

module.exports = router;
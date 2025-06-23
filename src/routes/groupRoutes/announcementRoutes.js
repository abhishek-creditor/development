const express = require('express');
const router = express.Router();

// ✅ Correct relative path to the controller
const announcementController = require('../../controllers/group/announcementController');

// Routes
router.post('/create', announcementController.createAnnouncement);
router.get('/:groupId', announcementController.getGroupAnnouncements);

module.exports = router;

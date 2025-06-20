const express = require('express');
const router = express.Router();
const announcementController = require('../../controllers/group/announcementController');

router.post('/create', announcementController.createAnnouncement);
router.get('/:groupId', announcementController.getAnnouncements);
router.delete('/:id', announcementController.deleteAnnouncement);

module.exports = router;

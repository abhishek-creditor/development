const express = require('express');
const router = express.Router();
const groupController = require('../../controllers/group/groupController');

router.post('/create', groupController.createGroup);
router.post('/add-member', groupController.addMember);
router.get('/:groupId/members', groupController.getGroupMembers);

module.exports = router;

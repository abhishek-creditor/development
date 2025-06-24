const express = require('express');
const router = express.Router();
const memberController = require('../../controllers/group/member_Controller');

// ✅ Add member
router.post('/', memberController.addMember);

// ✅ Remove member
router.delete('/', memberController.removeMember);

// ✅ Get all members of a group
router.get('/:group_id', memberController.getMembersByGroup);

module.exports = router;

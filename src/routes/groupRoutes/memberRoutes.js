const express = require('express');
const router = express.Router();

const memberController = require('../../controllers/group/member_Controller');


const { verifyToken } = require('../../middleware/authMiddleware');


router.post('/add', verifyToken, memberController.addMember);
router.delete('/remove', verifyToken, memberController.removeMember);
router.get('/:group_id', verifyToken, memberController.getMembersByGroup);

module.exports = router;

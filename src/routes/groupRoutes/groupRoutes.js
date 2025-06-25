const express = require('express');
const router = express.Router();
const groupController = require('../../controllers/group/groupController');
const { verifyToken } = require('../../middleware/authMiddleware'); // ✅ Corrected
router.post('/', verifyToken, groupController.createGroup);
router.get('/', verifyToken, groupController.getAllGroups);
router.get('/:id', verifyToken, groupController.getGroupById);
router.delete('/:id', verifyToken, groupController.deleteGroup);
module.exports = router;

const express = require('express');
const router = express.Router();
const groupController = require('../../controllers/group/groupController');

// Create group
router.post('/', groupController.createGroup);

// Get all groups
router.get('/', groupController.getAllGroups);

// Get single group by ID
router.get('/:id', groupController.getGroupById);

// Delete group
router.delete('/:id', groupController.deleteGroup);

module.exports = router;

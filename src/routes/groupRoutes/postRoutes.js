const express = require('express');
const router = express.Router();
const postController = require('../../controllers/group/postController');

// Create post (or announcement)
router.post('/', postController.createPost);

// Get all posts for a group
router.get('/:group_id', postController.getGroupPosts);

// Get only announcements for a group
router.get('/announcements/:group_id', postController.getAnnouncementsByGroup);

// Delete a post
router.delete('/:id', postController.deletePost);

module.exports = router;

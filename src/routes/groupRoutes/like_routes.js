const express = require('express');
const router = express.Router();
const likeController = require('../../controllers/group/like_controller');

// Like a post
router.post('/', likeController.addLike);

// Remove like
router.delete('/', likeController.removeLike);

module.exports = router;

const express = require('express');
const router = express.Router();
const likeController = require('../../controllers/group/like_controller');

// POST like
router.post('/', likeController.addLike);

// ✅ Remove like via POST (not DELETE)
router.post('/remove', likeController.removeLike);

module.exports = router;

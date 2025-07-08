const express = require('express');
const router = express.Router();
const likeController = require('../../controllers/group/like_controller');
const { verifyToken } = require('../../middleware/authMiddleware');

router.post('/like', verifyToken, likeController.addLike);
router.post('/unlike', verifyToken, likeController.removeLike);

module.exports = router;

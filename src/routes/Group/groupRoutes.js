const router = require("express").Router();
const groupCtrl = require("../../controllers/Group/groupController");
const { verifyToken } = require("../../middleware/authMiddleware");
const { mediaUploadMiddleware } = require("../../middleware/mediaUploadMiddleware");

router.post("/", verifyToken, groupCtrl.createGroup);
router.get("/", verifyToken,groupCtrl.getGroups);
router.get("/:id",verifyToken,groupCtrl.getGroupById);

// Posts
router.post("/createPost", verifyToken,mediaUploadMiddleware, groupCtrl.createPost);
router.get("/:groupId/posts", verifyToken, groupCtrl.getPosts);

// Comments & Likes
router.post("/posts/:postId/comments", verifyToken, groupCtrl.addComment);
router.post("/posts/:postId/likes", verifyToken, groupCtrl.addLike);

module.exports = router;

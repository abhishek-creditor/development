
const router = require("express").Router();
const groupCtrl = require("../../controllers/group/groupController"); // Fix: Group with capital G
const { verifyToken } = require("../../middleware/authMiddleware");
const { mediaUploadMiddleware } = require("../../middleware/mediaUploadMiddleware");

// Group Management
router.post("/", verifyToken, groupCtrl.createGroup); // Universal groups
router.post("/course", verifyToken, groupCtrl.createCourseGroup); // Course groups
router.get("/", verifyToken, groupCtrl.getGroups); // All groups
router.get("/type/:type", verifyToken, groupCtrl.getGroupsByType); // Groups by type (UNIVERSAL/COURSE)
router.put("/:groupId", verifyToken, groupCtrl.updateGroup); // Update group
router.delete("/:groupId", verifyToken, groupCtrl.deleteGroup); // Delete group
router.get("/:id", verifyToken, groupCtrl.getGroupById); // Get specific group

// Course Groups - NEW FUNCTIONALITY
router.get("/course/:courseId", verifyToken, groupCtrl.getCourseGroups); // Get all groups for a specific course
router.get("/course/:courseId/user", verifyToken, groupCtrl.getUserCourseGroups); // Get user's groups for a specific course

// Group Members
router.get("/:groupId/members", verifyToken, groupCtrl.getGroupMembers);
router.post("/:groupId/addMember", verifyToken, groupCtrl.addMember);
router.delete("/:groupId/members/:userId", verifyToken, groupCtrl.removeMember); // Remove member
router.post("/:groupId/leave", verifyToken, groupCtrl.leaveGroup); // Leave group

// Group Messages (Chat)
router.post("/:groupId/messages", verifyToken, mediaUploadMiddleware, groupCtrl.sendGroupMessage);
router.get("/:groupId/messages", verifyToken, groupCtrl.getGroupMessages);
router.delete("/:groupId/messages/:messageId", verifyToken, groupCtrl.deleteGroupMessage);
router.put("/:groupId/messages/:messageId", verifyToken, groupCtrl.updateGroupMessage);

// Posts
router.post("/createPost", verifyToken, mediaUploadMiddleware, groupCtrl.createPost);
router.get("/:groupId/posts", verifyToken, groupCtrl.getPosts);
router.put("/posts/:postId", verifyToken, groupCtrl.updatePost); // Update post
router.delete("/posts/:postId", verifyToken, groupCtrl.deletePost); // Delete post

router.post("/:groupId/announcements", verifyToken, mediaUploadMiddleware, groupCtrl.createAnnouncement);
router.get("/:groupId/announcements", verifyToken, groupCtrl.getAnnouncements);
router.get("/announcements/:announcementId", verifyToken, groupCtrl.getAnnouncementById);
router.put("/announcements/:announcementId", verifyToken, mediaUploadMiddleware, groupCtrl.updateAnnouncement);
router.delete("/announcements/:announcementId", verifyToken, groupCtrl.deleteAnnouncement);



// Comments & Likes
router.post("/posts/:postId/comments", verifyToken, groupCtrl.addComment);
router.put("/comments/:commentId", verifyToken, groupCtrl.updateComment); // Update comment
router.delete("/comments/:commentId", verifyToken, groupCtrl.deleteComment); // Delete comment
router.post("/posts/:postId/likes", verifyToken, groupCtrl.addLike);
router.delete("/posts/:postId/likes", verifyToken, groupCtrl.removeLike); // Remove like

router.post("/make-admin", verifyToken, groupCtrl.makeGroupAdmin);

// get admins (must come before ":id")
router.get("/:groupId/admins", verifyToken, groupCtrl.getGroupAdmins);

module.exports = router;

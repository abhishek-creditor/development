const router = require("express").Router();
const groupCtrl = require("../../controllers/group/groupController");
const { verifyToken } = require("../../middleware/authMiddleware");
const { mediaUploadMiddleware } = require("../../middleware/mediaUploadMiddleware");

// Group Management
router.post("/", verifyToken, groupCtrl.createGroup); // Universal groups
router.post("/course", verifyToken, groupCtrl.createCourseGroup); // Course groups
router.get("/", verifyToken, groupCtrl.getGroups); // All groups
router.get("/type/:type", verifyToken, groupCtrl.getGroupsByType); // Groups by type (UNIVERSAL/COURSE)
router.delete("/:groupId", verifyToken, groupCtrl.deleteGroup);
router.get("/:id", verifyToken, groupCtrl.getGroupById); // Get specific group


// Course Groups - NEW FUNCTIONALITY
router.get("/course/:courseId", verifyToken, groupCtrl.getCourseGroups); // Get all groups for a specific course
router.get("/course/:courseId/user", verifyToken, groupCtrl.getUserCourseGroups); // Get user's groups for a specific course

// Group Members
router.get("/:groupId/members", verifyToken, groupCtrl.getGroupMembers);
router.post("/:groupId/addMember", verifyToken, groupCtrl.addMember);

// Group Messages (Chat)
router.post("/:groupId/messages", verifyToken, mediaUploadMiddleware, groupCtrl.sendGroupMessage);
router.get("/:groupId/messages", verifyToken, groupCtrl.getGroupMessages);
router.delete("/:groupId/messages/:messageId", verifyToken, groupCtrl.deleteGroupMessage);

// Posts
router.post("/createPost", verifyToken, mediaUploadMiddleware, groupCtrl.createPost);
router.get("/:groupId/posts", verifyToken, groupCtrl.getPosts);

router.post("/:groupId/announcements", verifyToken, mediaUploadMiddleware, groupCtrl.createAnnouncement);
router.get("/:groupId/announcements", verifyToken, groupCtrl.getAnnouncements);
router.get("/announcements/:announcementId", verifyToken, groupCtrl.getAnnouncementById);
router.put("/announcements/:announcementId", verifyToken, mediaUploadMiddleware, groupCtrl.updateAnnouncement);
router.delete("/announcements/:announcementId", verifyToken, groupCtrl.deleteAnnouncement);



// Comments & Likes
router.post("/posts/:postId/comments", verifyToken, groupCtrl.addComment);
router.post("/posts/:postId/likes", verifyToken, groupCtrl.addLike);

router.post("/make-admin", verifyToken, groupCtrl.makeGroupAdmin);

// get admins (must come before ":id")
router.get("/:groupId/admins", verifyToken, groupCtrl.getGroupAdmins);

module.exports = router;
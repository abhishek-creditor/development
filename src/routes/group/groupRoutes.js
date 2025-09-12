
const router = require("express").Router();
<<<<<<< HEAD
const groupCtrl = require("../../controllers/group/groupController"); // Fix: Group with capital G
=======
const groupCtrl = require("../../controllers/group/groupController"); 
>>>>>>> 925d6d2ce9f5a2f64c8ec461d7a5cf11e3d0bfa2
const { verifyToken } = require("../../middleware/authMiddleware");
const { mediaUploadMiddleware } = require("../../middleware/mediaUploadMiddleware");

// Group Management
router.post("/", verifyToken, groupCtrl.createGroup); 
router.post("/course", verifyToken, groupCtrl.createCourseGroup); 
router.get("/", verifyToken, groupCtrl.getGroups); 
router.get("/type/:type", verifyToken, groupCtrl.getGroupsByType); 
router.put("/:groupId", verifyToken, groupCtrl.updateGroup); 
router.delete("/:groupId", verifyToken, groupCtrl.deleteGroup); 
router.get("/:id", verifyToken, groupCtrl.getGroupById); 


router.get("/course/:courseId", verifyToken, groupCtrl.getCourseGroups); 
router.get("/course/:courseId/user", verifyToken, groupCtrl.getUserCourseGroups); 

// Group Members
router.get("/:groupId/members", verifyToken, groupCtrl.getGroupMembers);
router.post("/:groupId/addMember", verifyToken, groupCtrl.addMember);
router.delete("/:groupId/members/:userId", verifyToken, groupCtrl.removeMember); 
router.post("/:groupId/leave", verifyToken, groupCtrl.leaveGroup);

// Group Messages (Chat)
router.post("/:groupId/messages", verifyToken, mediaUploadMiddleware, groupCtrl.sendGroupMessage);
router.get("/:groupId/messages", verifyToken, groupCtrl.getGroupMessages);
router.delete("/:groupId/messages/:messageId", verifyToken, groupCtrl.deleteGroupMessage);
router.put("/:groupId/messages/:messageId", verifyToken, groupCtrl.updateGroupMessage);

// Posts
router.post("/createPost", verifyToken, mediaUploadMiddleware, groupCtrl.createPost);
router.get("/:groupId/posts", verifyToken, groupCtrl.getPosts);
router.put("/posts/:postId", verifyToken, groupCtrl.updatePost); 
router.delete("/posts/:postId", verifyToken, groupCtrl.deletePost);

router.post("/:groupId/announcements", verifyToken, mediaUploadMiddleware, groupCtrl.createAnnouncement);
router.get("/:groupId/announcements", verifyToken, groupCtrl.getAnnouncements);
router.get("/announcements/:announcementId", verifyToken, groupCtrl.getAnnouncementById);
router.put("/announcements/:announcementId", verifyToken, mediaUploadMiddleware, groupCtrl.updateAnnouncement);
router.delete("/announcements/:announcementId", verifyToken, groupCtrl.deleteAnnouncement);



// Comments & Likes
router.post("/posts/:postId/comments", verifyToken, groupCtrl.addComment);
router.put("/comments/:commentId", verifyToken, groupCtrl.updateComment); 
router.delete("/comments/:commentId", verifyToken, groupCtrl.deleteComment); 
router.post("/posts/:postId/likes", verifyToken, groupCtrl.addLike);
router.delete("/posts/:postId/likes", verifyToken, groupCtrl.removeLike); 

router.post("/make-admin", verifyToken, groupCtrl.makeGroupAdmin);


router.get("/:groupId/admins", verifyToken, groupCtrl.getGroupAdmins);

module.exports = router;

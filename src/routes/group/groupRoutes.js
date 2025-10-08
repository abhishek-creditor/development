
const router = require("express").Router();
const groupCtrl = require("../../controllers/group/groupController");
const { verifyToken } = require("../../middleware/authMiddleware");
const { mediaUploadMiddleware } = require("../../middleware/mediaUploadMiddleware");

// Group Management
router.post("/", verifyToken, mediaUploadMiddleware, groupCtrl.createGroup);
router.post("/course", verifyToken, mediaUploadMiddleware, groupCtrl.createCourseGroup);
router.get("/", verifyToken, groupCtrl.getGroups); 
router.get("/type/:type", verifyToken, groupCtrl.getGroupsByType); 
router.put("/:groupId", verifyToken, mediaUploadMiddleware, groupCtrl.updateGroup); 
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

// Announcements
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

// Polls
// Polls
router.post("/:groupId/polls", verifyToken, groupCtrl.createPoll);

// IMPORTANT: keep this BEFORE :pollId
router.get("/:groupId/polls/pinned", verifyToken, groupCtrl.getPinnedPolls);

router.get("/:groupId/polls/:pollId", verifyToken, groupCtrl.getPoll);
router.post("/:groupId/polls/:pollId/vote", verifyToken, groupCtrl.votePoll);
router.post("/:groupId/polls/:pollId/pin", verifyToken, groupCtrl.pinPoll);


module.exports = router;
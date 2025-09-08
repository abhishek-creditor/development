const router = require("express").Router();
const groupCtrl = require("../../controllers/group/groupController");
const { verifyToken } = require("../../middleware/authMiddleware");
const { mediaUploadMiddleware } = require("../../middleware/mediaUploadMiddleware");


router.post("/", verifyToken, groupCtrl.createGroup);
router.post("/course", verifyToken, groupCtrl.createCourseGroup); 
router.get("/", verifyToken, groupCtrl.getGroups);
router.get("/type/:type", verifyToken, groupCtrl.getGroupsByType);
router.delete("/:groupId", verifyToken, groupCtrl.deleteGroup);
router.get("/:id", verifyToken, groupCtrl.getGroupById); 



router.get("/course/:courseId", verifyToken, groupCtrl.getCourseGroups);
router.get("/course/:courseId/user", verifyToken, groupCtrl.getUserCourseGroups);

router.get("/:groupId/members", verifyToken, groupCtrl.getGroupMembers);
router.post("/:groupId/addMember", verifyToken, groupCtrl.addMember);


router.post("/:groupId/messages", verifyToken, mediaUploadMiddleware, groupCtrl.sendGroupMessage);
router.get("/:groupId/messages", verifyToken, groupCtrl.getGroupMessages);
router.delete("/:groupId/messages/:messageId", verifyToken, groupCtrl.deleteGroupMessage);

router.post("/createPost", verifyToken, mediaUploadMiddleware, groupCtrl.createPost);
router.get("/:groupId/posts", verifyToken, groupCtrl.getPosts);

router.post("/:groupId/announcements", verifyToken, mediaUploadMiddleware, groupCtrl.createAnnouncement);
router.get("/:groupId/announcements", verifyToken, groupCtrl.getAnnouncements);
router.get("/announcements/:announcementId", verifyToken, groupCtrl.getAnnouncementById);
router.put("/announcements/:announcementId", verifyToken, mediaUploadMiddleware, groupCtrl.updateAnnouncement);
router.delete("/announcements/:announcementId", verifyToken, groupCtrl.deleteAnnouncement);




router.post("/posts/:postId/comments", verifyToken, groupCtrl.addComment);
router.post("/posts/:postId/likes", verifyToken, groupCtrl.addLike);

router.post("/make-admin", verifyToken, groupCtrl.makeGroupAdmin);
router.get("/:groupId/admins", verifyToken, groupCtrl.getGroupAdmins);

module.exports = router;
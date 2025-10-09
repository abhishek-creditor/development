const router = require("express").Router();
const ctrl = require("../../controllers/privategroup/privateGroupController");
const { verifyToken } = require("../../middleware/authMiddleware");
const { mediaUploadMiddleware } = require("../../middleware/mediaUploadMiddleware");

router.post("/", verifyToken, mediaUploadMiddleware, ctrl.createPrivateGroup);
router.get("/me", verifyToken, ctrl.getMyPrivateGroup);
router.delete("/me", verifyToken, ctrl.deleteMyPrivateGroup);
// admin remove  member
// Add this line after line 22
router.delete("/:groupId/members/:userId", verifyToken, ctrl.removeMember);


router.get("/all", verifyToken, ctrl.getAllPrivateGroups);

// List PRIVATE groups where the logged-in user is a member
router.get("/member-of", verifyToken, ctrl.getMyMemberPrivateGroups);

// Edit private group (group admin or system admin)
router.patch("/:groupId", verifyToken, mediaUploadMiddleware, ctrl.updatePrivateGroup);

// Admin: delete any private group
router.delete("/:groupId", verifyToken, ctrl.adminDeleteGroup);

router.get("/:groupId/members", verifyToken, ctrl.getMembers);
router.post("/:groupId/leave", verifyToken, ctrl.leaveGroup);

router.post("/:groupId/invitations", verifyToken, ctrl.inviteMembers);

// must be BEFORE :token
router.get("/invitations/pending", verifyToken, ctrl.getMyPendingInvitations);

// constrain token to hex so "pending" never matches this route
router.get("/invitations/:token([a-f0-9]{48})", ctrl.getInvitationByToken);

router.post("/invitations/:token/accept", verifyToken, ctrl.acceptInvitation);
router.post("/invitations/:token/reject", verifyToken, ctrl.rejectInvitation);

router.post("/:groupId/messages", verifyToken, mediaUploadMiddleware, ctrl.sendMessage);
router.get("/:groupId/messages", verifyToken, ctrl.getMessages);
router.patch("/:groupId/messages/:messageId", verifyToken, ctrl.updateMessage);
router.delete("/:groupId/messages/:messageId", verifyToken, ctrl.deleteMessage);

router.post("/:groupId/polls", verifyToken, ctrl.createPoll);
router.get("/:groupId/polls/:pollId", verifyToken, ctrl.getPoll);
router.post("/:groupId/polls/:pollId/vote", verifyToken, ctrl.votePoll);
router.post("/:groupId/polls/:pollId/pin", verifyToken, ctrl.pinPoll);
router.get("/:groupId/polls/pinned", verifyToken, ctrl.getPinnedPolls);

//
router.post("/:groupId/messages/:messageId/read", verifyToken, ctrl.markMessageRead);
router.get("/:groupId/messages/:messageId/read-status", verifyToken, ctrl.getMessageReadStatus);

module.exports = router;
// sockets/group.js
const groupDao = require("../dao/Group/groupDao");

function groupSocket(io) {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // Join Group Room
    socket.on("joinGroup", ({ groupId, userId }) => {
      socket.join(groupId);
      console.log(`User ${userId} joined group ${groupId}`);
    });

    // Handle sending messages
    socket.on("sendGroupMessage", async ({ groupId, userId, content, media_url }) => {
      try {
        // Save to DB
        const message = await groupDao.createGroupMessage({
          group_id: groupId,
          sender_id: userId,
          content,
          media_url: media_url || null,
        });

        // Broadcast to all in room
        io.to(groupId).emit("newGroupMessage", message);
      } catch (err) {
        console.error("Error sending group message:", err);
      }
    });

    // Leave Group
    socket.on("leaveGroup", ({ groupId, userId }) => {
      socket.leave(groupId);
      console.log(`User ${userId} left group ${groupId}`);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
}

module.exports = groupSocket;

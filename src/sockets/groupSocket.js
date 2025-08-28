const groupDao = require("../dao/group.dao");

function socketHandler(io) {
  io.on("connection", (socket) => {
    console.log("⚡ User connected:", socket.id);

    // Join group room
    socket.on("joinGroup", (groupId) => {
      socket.join(groupId);
      console.log(`User ${socket.id} joined group ${groupId}`);
    });

    // Send group message
    socket.on("sendMessage", async ({ groupId, senderId, message }) => {
      const msg = await groupDao.createMessage({ groupId, senderId, message });
      io.to(groupId).emit("receiveMessage", msg);
    });

    socket.on("disconnect", () => {
      console.log("❌ User disconnected:", socket.id);
    });
  });
}

module.exports = socketHandler;

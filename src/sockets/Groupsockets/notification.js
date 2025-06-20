// src/sockets/Groupsockets/notification.js
module.exports = (io, socket) => {
  console.log("📢 Notification handler active");

  socket.on("test-notification", (data) => {
    socket.emit("notification", { message: "✅ Test notification sent!", data });
  });
};

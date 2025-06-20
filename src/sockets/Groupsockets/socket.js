const chatHandler = require('./chat');
const notificationHandler = require('./notification');
const jwt = require('jsonwebtoken');

// Corrected path here based on your folder structure
const { findUserById } = require('../../middleware/auth');

const setupSockets = (io) => {
  io.use(async (socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) return next(new Error("No token provided"));

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await findUserById(decoded.userId);
      if (!user) return next(new Error("User not found"));

      socket.user = {
        id: user.id,
        first_name: user.first_name,
        last_name: user.last_name,
        role: user.user_roles[0].role,
      };

      next();
    } catch (err) {
      console.error("Socket auth error:", err.message);
      return next(new Error("Invalid token"));
    }
  });

  io.on("connection", (socket) => {
    console.log(`🔌 User connected: ${socket.user.first_name} ${socket.user.last_name}`);
    chatHandler(io, socket);
    notificationHandler(io, socket);

    socket.on("disconnect", () => {
      console.log(`❌ User disconnected: ${socket.user.first_name}, ID - ${socket.user.id}`);
    });
  });
};

module.exports = setupSockets;

module.exports = function (io, socket) {
  socket.on('send_notification', ({ userId, message }) => {
    io.to(`user_${userId}`).emit('receive_notification', message);
  });
};

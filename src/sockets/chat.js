const chatHandler = (io, socket) => {
  socket.on('join_conversation', (conversationId) => {
    console.log(`Socket ${socket.id} joining room: ${conversationId}`);
    socket.join(conversationId);
    console.log(`Socket ${socket.id} rooms after join:`, socket.rooms);
  });

  socket.on('send_message', async ({ conversationId, senderId, message }) => {
    console.log(`Received message from ${senderId} for conversation ${conversationId}: ${message}`);

    if (!conversationId || !senderId || !message || message.trim() === '') {
      console.log('Invalid message data');
      return;
    }

    try {
      const savedMessage = await prisma.chat_message.create({
        data: {
          conversationId,
          senderId,
          message: message.trim(),
        },
      });

      const messageData = {
        id: savedMessage.id,
        conversationId: savedMessage.conversationId,
        senderId: savedMessage.senderId,
        message: savedMessage.message,
        createdAt: savedMessage.createdAt,
      };

      console.log(`Broadcasting message to room ${conversationId}`, messageData);
      io.to(conversationId).emit('new_message', messageData);
    } catch (err) {
      console.error('Error saving or sending message:', err);
    }
  });
};

// sockets/chat.js

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const usersInRoom = {};

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('✅ Socket connected:', socket.id);

    // Join a group room
    socket.on('join-group', ({ username, groupId }) => {
      socket.join(groupId);
      socket.username = username;
      socket.groupId = groupId;

      // Track users in group
      if (!usersInRoom[groupId]) usersInRoom[groupId] = [];
      if (!usersInRoom[groupId].includes(username)) {
        usersInRoom[groupId].push(username);
      }

      io.to(groupId).emit('member-list', usersInRoom[groupId]);
      console.log(`👥 User ${username} joined group ${groupId}`);
    });

    // Send group message (text, voice, media)
    socket.on('send-group-message', async ({ group_id, sender_id, content, type, mime_type }) => {
      try {
        const saved = await prisma.groupMessage.create({
          data: {
            group_id,
            sender_id,
            content,
            type,
            mime_type,
          },
        });

        io.to(group_id).emit('receive-group-message', saved);
        console.log(`📩 Message sent in group ${group_id} by ${sender_id}`);
      } catch (err) {
        console.error('❌ Error saving message:', err.message);
      }
    });

    // Handle disconnect
    socket.on('disconnect', () => {
      const { username, groupId } = socket;
      if (groupId && usersInRoom[groupId]) {
        usersInRoom[groupId] = usersInRoom[groupId].filter(u => u !== username);
        io.to(groupId).emit('member-list', usersInRoom[groupId]);
      }

      console.log('🔌 Socket disconnected:', socket.id);
    });
  });
};

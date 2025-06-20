require('dotenv').config();
const express = require('express');
const http = require('http');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const { Server } = require('socket.io');
const { PrismaClient } = require('@prisma/client');
// Configs & Middlewares
const cloudinary = require('./src/config/cloudinaryConfig');
const uploadVoice = require('./src/middleware/uploadVoice');
const { uploadMediaToCloudinary } = require('./src/middleware/uploadMiddleware'); // ✅ fixed import name
const prisma = new PrismaClient();
const app = express();
app.use(cors());
app.use(express.json());
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] },
});
// ✅ Upload Voice Route
app.post('/upload-voice', uploadVoice.single('audio'), async (req, res) => {
  try {
    const filePath = req.file.path;
    const result = await cloudinary.uploader.upload(filePath, {
      resource_type: 'video', // Supports webm/audio
    });

    fs.unlinkSync(filePath);
    return res.json({ url: result.secure_url });
  } catch (err) {
    console.error('Voice Upload Error:', err);
    res.status(500).json({ error: 'Voice upload failed' });
  }
});
// ✅ Upload Media Route (image, video, PDF, etc.)
app.post('/upload-media', uploadMediaToCloudinary, async (req, res) => {
  try {
    const filePath = req.file.path;
    const result = await cloudinary.uploader.upload(filePath, {
      resource_type: 'auto',
    });

    fs.unlinkSync(filePath);
    const ext = path.extname(req.file.originalname).slice(1);
    const mime = result.resource_type + '/' + ext;
    return res.json({
      url: result.secure_url,
      mime_type: mime,
    });
  } catch (err) {
    console.error('Media Upload Error:', err);
    res.status(500).json({ error: 'Media upload failed' });
  }
});
// ✅ Ensure User Exists
const ensureUser = async (id) => {
  await prisma.users.upsert({
    where: { id },
    update: {},
    create: {
      id,
      first_name: `User${id}`,
      last_name: 'Default',
      email: `${id}@example.com`,
      phone: '0000000000',
      password: 'defaultpass',
      auth_provider: 'local',
    },
  });
};

// ✅ Socket.IO Chat Events
io.on('connection', (socket) => {
  console.log(`✅ Client connected: ${socket.id}`);

  socket.on('private_chat', ({ from, to }) => {
    const room = [from, to].sort().join('_');
    socket.join(room);
    console.log(`🟢 ${from} joined room: ${room}`);
    socket.emit('joined_room', room);
  });

  socket.on('client_message', async ({ room, message, from, to, type = 'TEXT', mime_type }) => {
    if (!room || !message || !from || !to) {
      socket.emit('error_message', 'Room, message, from, and to are required.');
      return;
    }

    try {
      await ensureUser(from);
      await ensureUser(to);

      let conversation = await prisma.conversations.findFirst({
        where: {
          OR: [
            { user1_id: from, user2_id: to },
            { user1_id: to, user2_id: from },
          ],
        },
      });

      if (!conversation) {
        const conv_id = [from, to].sort().join('_');
        conversation = await prisma.conversations.create({
          data: {
            conv_id,
            subject: `Conversation between ${from} and ${to}`,
            user1_id: from,
            user2_id: to,
          },
        });
        console.log(`🆕 New conversation: ${conversation.conv_id}`);
      }

      const savedMessage = await prisma.chat_message.create({
        data: {
          sender_id: from,
          receiver_id: to,
          content: message,
          conversation_id: conversation.conv_id,
          type: type.toUpperCase(),
          mime_type: mime_type || null,
        },
      });

      io.to(room).emit('server_message', {
        from,
        to,
        message,
        type,
        mime_type: savedMessage.mime_type,
        timestamp: savedMessage.timeStamp,
      });

      console.log(`💬 ${type} message sent from ${from} to ${to}`);
    } catch (err) {
      console.error('❌ Message saving error:', err);
      socket.emit('error_message', 'Message saving failed.');
    }
  });

  socket.on('disconnect', () => {
    console.log(`🚪 Client disconnected: ${socket.id}`);
  });
});

// 🚀 Start Server
server.listen(9000, () => {
  console.log('🚀 Server running at http://localhost:9000');
});

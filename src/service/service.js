const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const bodyParser = require('body-parser');
const redis = require('./config/Redis'); // Make sure this Redis client is correctly configured
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
cors: { origin: '*', methods: ['GET', 'POST'] }
});
// Middleware
app.use(bodyParser.json());
// OTP Generation Logic
const generateOtp = async (email) => {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  await redis.setEx(`otp:${email}`, 300, otp); // Store OTP for 5 minutes
  return otp;
};
const verifyOtp = async (email, code) => {
  const storedCode = await redis.get(`otp:${email}`);
  if (!storedCode || storedCode !== code) return false;
  await redis.del(`otp:${email}`);
  return true;
};
// === OTP Routes ===
app.post('/send-otp', async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'Email required' });
  const otp = await generateOtp(email);
  console.log(`OTP for ${email}: ${otp}`); // Ideally, send this via email
  res.json({ message: 'OTP sent successfully' });
});
app.post('/verify-otp', async (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) return res.status(400).json({ error: 'Email and OTP required' });
  const valid = await verifyOtp(email, otp);
  if (!valid) return res.status(401).json({ error: 'Invalid or expired OTP' });
  res.json({ message: 'OTP verified successfully'});
});
// === Socket.IO Chat Setup ===
io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);
  // Handle joining a private room for two users
  socket.on('private_chat', ({ from, to }) => {
    if (!from || !to) {
      socket.emit('error_message', 'Both from and to user IDs are required.');
      return;
    }
    // Save userId on socket for message attribution
    socket.userId = from;
    // Create a room name based on sorted user IDs (to ensure consistency)
    const room = [from, to].sort().join('_');
    // Join the room
    socket.join(room);
    console.log(`User ${from} joined room: ${room}`);
    // Notify client that they joined the room
    socket.emit('joined_room', room);
  });
  // Handle sending a message to a room
  socket.on('client_message', ({ room, message }) => {
    if (!room || !message) {
      socket.emit('error_message', 'Room and message are required.');
      return;
    }
    //Emit message to everyone in the room (including sender)
    io.to(room).emit('server_message', {
      from: socket.userId || socket.id,
      message,
      room,
      timestamp: new Date().toISOString(),
    });
  });
  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});
// Start the server
server.listen(9000, () => {
  console.log('Server running on http://localhost:9000');
});

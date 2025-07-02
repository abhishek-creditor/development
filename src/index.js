const express = require("express");
const app = express();
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
require("dotenv").config();
const cookieParser = require("cookie-parser");
const session = require("express-session");
const passport = require("passport");
const fileUpload = require("express-fileupload");
const { Readable } = require("stream");
const cloudinary = require('./config/cloudinary')
const prisma = require("./config/prismaClient");
const setupSockets = require("./sockets/Groupsockets/socket");
const authRoutes = require("./routes/auth/authroutes");
const chatbotRoutes = require("./routes/chatbotroutes");
const groupRoutes = require("./routes/groupRoutes/groupRoutes");
const postRoutes = require("./routes/groupRoutes/postRoutes");
const commentRoutes = require("./routes/groupRoutes/commentRoutes");
const likeRoutes = require("./routes/groupRoutes/like_routes");
const messageRoutes = require("./routes/groupRoutes/messageRoutes");
const memberRoutes = require("./routes/groupRoutes/memberRoutes");
const adminRoutes = require("./routes/groupRoutes/adminRoutes");
const groupResourceRoutes = require("./routes/groupRoutes/resource_routes");
const userRoutes = require("./routes/user/userRoutes");
const catalogRoutes = require("./routes/catalog/catalogRoutes");
const courseRoutes = require("./routes/admin/adminRoutes");
const ticketRoutes = require('./routes/supportTicket/supportTicket_routes');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
  })
);
app.use(passport.initialize());
app.use(passport.session());
require("./config/passport")(passport);

app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
  })
);
app.get("/", (req, res) => {
  res.send("Hello There!!!");
});
app.use("/api/auth", authRoutes);
app.use("/api/chatbot", chatbotRoutes);
app.use("/api/group_feature/groups", groupRoutes);
app.use("/api/group_feature/members", memberRoutes);
app.use("/api/group_feature/posts", postRoutes);
app.use("/api/group_feature/comments", commentRoutes);
app.use("/api/group_feature/likes", likeRoutes);
app.use("/api/group_feature/messages", messageRoutes);
app.use("/api/group_feature/resources", groupResourceRoutes);
app.use("/api/group_feature/admins", adminRoutes);
app.use("/api/user", userRoutes);
app.use("/api/catalog", catalogRoutes);
app.use("/api/courses", courseRoutes);
app.use('/api/support-tickets', ticketRoutes);
app.post("/media/upload", async (req, res) => {
  try {
    const { sender_id, roomId, type = "MEDIA" } = req.body;
    if (!req.files || !req.files.media || !sender_id || !roomId) {
      return res.status(400).json({ error: "Missing fields or file" });
    }
    const media = req.files.media;
    const bufferStream = new Readable();
    bufferStream.push(media.data);
    bufferStream.push(null);
    const cloudinaryStream = cloudinary.uploader.upload_stream(
      { resource_type: "auto" },
      async (error, result) => {
        if (error) {
          console.error("❌ Cloudinary upload error:", error);
          return res.status(500).json({ error: "Upload failed" });
        }
        const fileUrl = result.secure_url;
        try {
          const savedMessage = await prisma.groupMessage.create({
            data: {
              sender_id: sender_id,
              group_id: roomId,
              content: fileUrl,
              type: type.toUpperCase(),
              mime_type: media.mimetype,
            },
          });
          res.status(200).json({ url: fileUrl, saved: savedMessage });
        } catch (dbErr) {
          console.error("❌ DB save error:", dbErr.message);
          res.status(500).json({ error: "Failed to save message" });
        }
      }
    );
    bufferStream.pipe(cloudinaryStream);
  } catch (err) {
    console.error("❌ Unexpected error:", err.message);
    res.status(500).json({ error: "Unexpected error occurred" });
  }
});
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});
setupSockets(io);

(async function initialize() {
  try {
    await prisma.$connect();
    console.log("✅ Database connected");

    server.listen(process.env.PORT || 9000, () => {
      console.log(`🚀 Server is running on port ${process.env.PORT || 9000}`);
    });
  } catch (error) {
    console.error("❌ Error connecting to the database:", error.message);
    process.exit(1);
  }
})();

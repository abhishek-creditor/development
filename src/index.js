const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();
const cookieParser = require("cookie-parser");
const session = require("express-session");
const passport = require("passport");
const fileUpload = require("express-fileupload");
const { Readable } = require("stream");
const http = require("http");
const { Server } = require("socket.io");
const prisma = require("./config/prismaClient");
const cloudinary = require("./config/cloudinary");
const setupSockets = require("./sockets/Groupsockets/socket");
const authRoutes = require("./routes/auth/auth.routes");
const chatbotRoutes = require("./routes/chatbotroutes");
// Group Routes
const groupRoutes = require("./routes/groupRoutes/groupRoutes");
const messageRoutes = require("./routes/groupRoutes/messageRoutes");
const postRoutes = require("./routes/groupRoutes/postRoutes");
const commentRoutes = require("./routes/groupRoutes/commentRoutes");
const announcementRoutes = require("./routes/groupRoutes/announcementRoutes");
const PORT = process.env.PORT || 9000;
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

// ==== Middleware ====
app.use(express.json());
app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
  })
);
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

// ==== Base Route ====
app.get("/", (req, res) => {
  res.send("Hello There!!!");
});

// ==== Core Routes ====
app.use("/api/auth", authRoutes);
app.use("/api/chatbot", chatbotRoutes);

// ==== Group Feature Routes ====
app.use("/api/group", groupRoutes);
app.use("/api/group/messages", messageRoutes);
app.use("/api/group/posts", postRoutes);
app.use("/api/group/comments", commentRoutes);
app.use("/api/group/announcements", announcementRoutes);

// ==== Media Upload Endpoint for Group Chat ====
app.post("/media/upload", async (req, res) => {
  try {
    const { senderId, roomId, type = "MEDIA" } = req.body;

    if (!req.files || !req.files.media || !senderId || !roomId) {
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
              sender_id: senderId,
              group_id: roomId,
              content: fileUrl,
              type: type.toUpperCase(), // Should match enum: TEXT, VOICE, MEDIA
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

// ==== Socket.IO Setup ====
setupSockets(io);

// ==== Start Server ====
(async function initialize() {
  try {
    await prisma.$connect();
    console.log("✅ Database connected");

    server.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Error connecting to the database:", error.message);
    process.exit(1);
  }
})();

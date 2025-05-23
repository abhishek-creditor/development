const express = require("express");
const app = express();
const cors = require("cors");

const http = require('http');
const socketIo = require('socket.io');
const setupSockets = require('./sockets/socket');

require("dotenv").config();
const cookieParser = require("cookie-parser");
const session = require("express-session");
const passport = require("passport");
const prisma = require('./config/prismaClient'); // adjust if prismaClient is not in ./config
const fileUpload = require("express-fileupload");
app.use(express.json()); // Add this line
app.use(express.urlencoded({ extended: true })); // Optional: supports form submission
const authRoutes = require("../src/routes/auth/auth.routes");
const courseRoutes=require("../src/routes/admin/adminRoutes")

const server = http.createServer(app);

const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }
})

// Import your existing routes
const authRoutes = require("./routes/auth/auth.routes");

// Import chatbot routes
const chatbotRoutes = require('./routes/chatbotroutes');
const chatbotController = require('./controllers/chatbot/chatbotcontroller');

// import contactus routes
const contactUsRoutes = require('./routes/contactUsRoutes');

app.use(express.json()); // To parse JSON bodies

// Use your routes with /api prefix
app.use('/api', contactUsRoutes);


// Import your cron jobs
const { startCronJobs } = require('./cron/cronjob.js');

const PORT = process.env.PORT || 9000;

// Middleware
app.use(express.json());
app.use(fileUpload({
  useTempFiles: true,
  tempFileDir: "/tmp/"
}));

const userRoutes = require("./routes/user/userRoutes");
app.use(cookieParser());


// app.use(
//   cors({
//     origin: "http://localhost:3000",
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     credentials: true,
//   })
// );

app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true,
}));

app.use(passport.initialize());
app.use(passport.session());
setupSockets(io);

require("./config/passport")(passport);
require("../src/config/passport")(passport);



app.get("/", (req, res) => {
  res.send("Hello There!!!");
});

// Existing routes
app.use("/api/auth", authRoutes);
app.use('/api', courseRoutes);


// --- Chatbot routes ---
app.use('/api/chatbot', chatbotRoutes);

// Default root route
app.get("/", (req, res) => {
  res.send("ATHENA LMS Backend is running");
});

// Connect to database and start server
(async function initialize() {
  try {
    await prisma.$connect();
    console.log(`Database connected!!`);

    // Start cron jobs AFTER DB connected
    startCronJobs();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });

  } catch (error) {
    console.error('Error connecting to the database:', error.message);
    process.exit(1);
  }
})();

const express = require("express");
const app = express();
const cors = require("cors");

const http = require('http');
const socketIo = require('socket.io');
const setupSockets = require('./sockets/socket');

require("dotenv").config();
const cookieParser = require("cookie-parser");
const PORT = process.env.PORT || 9000;
const session = require("express-session");
const passport = require("passport");
const prisma = require('./config/prismaClient')

// calendar imports
const eventRoutes = require('./api/events/event.routes.js');
const participantRoutes = require('./api/participants/participants.routes');
const reminderRoutes = require('./api/reminders/reminders.routes');

const authRoutes = require("./routes/auth/auth.routes");
const courseRoutes = require("./routes/admin/adminRoutes");
const userRoutes = require("./routes/user/userRoutes"); 
const catalogRoutes = require("./routes/catalog/catalogRoutes");

// Calendar feature routes
const eventRoutes = require("./routes/calendar/events/event.routes");
const participantRoutes = require("./routes/calendar/participants/participants.routes");
const reminderRoutes = require("./routes/calendar/reminders/reminders.routes");

const server = http.createServer(app);

const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }
})

app.use(express.json());
app.use(cookieParser());

// app.use(
//   cors({
//     origin: "http://localhost:3000",
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     credentials: true,
//   })
// );

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
  })
);

app.use(passport.initialize());
app.use(passport.session());
setupSockets(io);

require("./config/passport")(passport);

app.get("/", (req, res) => {
  res.send("Hello There!!!");
});

// Optional: Calendar root check
app.get('/calendar', (req, res) => {
  res.send('Calendar API is running!');
});

app.use("/api/auth", authRoutes);
app.use('/api', courseRoutes);
app.use("/api/user", userRoutes);
app.use("/api/catalog", catalogRoutes);

// calendar routes
app.use("/api/events", eventRoutes);
app.use("/api/participants", participantRoutes);
app.use("/api/reminders", reminderRoutes);


(async function initialize() {
  try {
    await prisma.$connect();
    console.log(`Database connected!!`);

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });

  } catch (error) {
    console.error('Error connecting to the database:', error.message);
    process.exit(1);
  }
})();
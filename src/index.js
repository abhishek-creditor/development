const express = require("express");
const app = express();
const cors = require("cors");
const path = require('path');
const http = require('http');
const socketIo = require('socket.io');
const setupSockets = require('./sockets/socket');

require("dotenv").config();
const bodyParser = require("body-parser");
const paymentController = require("./controllers/payment/paymentController");
require("./cron/notificationCron");
require("./cron/privateChat/privateChatCron.js");
require("./cron/group/groupCron.js")
const cookieParser = require("cookie-parser");
const PORT = process.env.PORT || 9000;
const session = require("express-session");
const passport = require("passport");
const prisma = require('./config/prismaClient')
const authRoutes = require("./routes/auth/auth.routes");
const adminCourseRoutes = require("./routes/admin/adminRoutes");
const userRoutes = require("./routes/user/userRoutes"); 
const catalogRoutes = require("./routes/catalog/catalogRoutes");
//const courseRoutes = require("./routes/admin/adminRoutes");
const ticketRoutes = require("./routes/supportTicket/supprtTicektRoutes");
const lessonRoutes = require('./routes/lesson/lessonRoutes');
const courseRoutes = require("./routes/admin/adminRoutes");
const quizzes = require("./routes/Quiz/QuizRoutes");
const fileUpload = require("express-fileupload");
const chatbotRoutes = require("./routes/chatbot/chatbotRoutes");
const adminAssignmentRoutes = require('./routes/Assignment/adminAssignmentRoutes');
const userAssignmentRoutes = require('./routes/Assignment/userAssignmentRoutes');
const adminEssayRoutes = require('./routes/essay/adminEssayRoutes');
const userEssayRoutes = require('./routes/essay/userEssayRoutes');
const debateRoutes = require("./routes/debate/debateRoutes");
const searchRoutes = require("./routes/search/searchRoutes");
const modulesRoutes = require('./routes/modules/modulesRoutes');
const moduleRouteformoduleunlock = require('./routes/modules/modulesRoutes');
const pgbackupRoutes = require('./routes/pg_backup/backup.routes');
const instructorRoutes = require('./routes/instructor/instructorRoutes');
const lessonContentRoutes = require('./routes/lesson/lessonContent.routes');
const lessonResource = require('./routes/lesson/lessonResourceRoutes')

const orderRoutes = require('./routes/payment/orderRoutes');
const paymentRoutes = require('./routes/payment/paymentRoutes');
const consultationRoutes = require('./routes/consultation/consultationRoutes.js');
const website_servicesRoutes = require('./routes/website_sevices/website_servicesRoutes.js');

// Calendar feature routes
const eventRoutes = require("./routes/calendar/events/event.routes");
const participantRoutes = require("./routes/calendar/participants/participants.routes");
const reminderRoutes = require("./routes/calendar/reminders/reminders.routes");
const scormRoutes = require("./routes/scorm/scormRoutes")
const assetRoutes = require("./routes/assests/assestRoutes");
// Notifications routes
const notificationRoutes = require('./routes/notifications/notificationsRoutes');
const privateChatRoutes = require('./routes/message/privateChatRoutes.js');

//group routes
const groupRoutes = require("./routes/group/groupRoutes");
const privateGroupRoutes = require('./routes/privateGroup/privateGroupRoutes');

//org routes

const organizationRoutes = require("./routes/organization/organiztionRoutes.js");

const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: ["http://localhost:3000",, "https://lmsathena.com", "https://athenaa-lesson-editor.netlify.app",
"https://www.lmsathena.com", "https://creditor-frontend-p6lt.onrender.com"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  }
})
//test
app.post(
  "/api/payment/webhook",
  bodyParser.raw({ type: "application/json" }),
  paymentController.handleStripeWebhook
);


app.use(express.json());
app.use(cookieParser());
//test

app.use(express.static(path.join(__dirname, 'public')));

app.use(
  cors({
    origin: ["http://localhost:3000", "https://lmsathena.com", "https://athenaa-lesson-editor.netlify.app","https://www.lmsathena.com", "https://creditor-frontend-p6lt.onrender.com"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  })
);


app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false, // ✅ Only save authenticated sessions
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'None' : 'Lax',
        maxAge: 24 * 60 * 60 * 1000 
    }
})
);
app.use(passport.initialize());
app.use(passport.session());
setupSockets(io);
app.set('io', io);
app.use("/src", express.static(path.join(__dirname, "src")));

require("./config/passport")(passport);

app.get("/", (req, res) => {
  res.send("Hello There!!!");
});

app.use("/api/auth", authRoutes);
app.use("/api/course", adminCourseRoutes);
app.use("/api/user", userRoutes);
app.use("/api/catalog", catalogRoutes);
app.use("/api/support-tickets", ticketRoutes);
app.use("/api/debate",debateRoutes);
app.use("/api/search", searchRoutes);
app.use('/api/course/:courseid/modules', modulesRoutes);
app.use("/api/modules",moduleRouteformoduleunlock);
app.use("/api/courses", courseRoutes);
app.use("/api/quiz", quizzes);
app.use("/api/org",organizationRoutes);


app.use("/api/payment",paymentRoutes);
//lesson api for admin
app.use('/api/course/:courseid/modules/:moduleid/lesson' , lessonRoutes);
app.use('/api/lessoncontent', lessonContentRoutes)
app.use('/api/resource',lessonResource)
app.use('/api/course/:courseid/modules/:moduleid/assessment/assignment' , adminAssignmentRoutes);
app.use('/api/user/course/:courseid/modules/:moduleid/assessment/assignment', userAssignmentRoutes);

//essay routes
app.use('/api/course/:courseid/modules/:moduleid/assessment/essay', adminEssayRoutes );
app.use('/api/user/course/:courseid/modules/:moduleid/assessment/essay', userEssayRoutes);

app.use("/api/chatbot",  chatbotRoutes);

app.use("/api/private-messaging" , privateChatRoutes);

// app.use(fileUpload());

app.use("/api/scorm",scormRoutes);
app.use('/scorm', scormRoutes);



// calendar routes
app.use("/calendar/events", eventRoutes);
app.use("/calendar/participants", participantRoutes);
app.use("/calendar/reminders", reminderRoutes);

//payment-order routes
app.use("/payment-order", orderRoutes);
app.use("/api/consultations",consultationRoutes);
app.use("/api/website_services",website_servicesRoutes);
// Notifications routes
app.use('/api/notifications', notificationRoutes);
app.use('/api/pg_backup', pgbackupRoutes);
// Notifications routes
app.use('/api/notifications', notificationRoutes);

app.use('/api/instructor', instructorRoutes);
// require('./cron/jobs/refreshCron');
require('./cron/jobs/expireSubscription');

app.use('/api/assets', assetRoutes);
app.set('io', io);

//group routes
app.use("/groups", groupRoutes);
app.use('/api/private-groups', privateGroupRoutes);



(async function initialize() {
  try {
    await prisma.$connect();
    console.log(`Database connected!!`);

server.listen(PORT, () => {
  console.log('server running at http://localhost:9000');
});
  } catch (error) {
    console.error('Error connecting to the database:', error.message);
    process.exit(1);
  }
})();
async function shutdown() {
  console.log("\n Shutting down...");
  try {
    await prisma.$disconnect();   
    console.log(" Database disconnected.");
  } catch (err) {
    console.error("Error during disconnection:", err.message);
  } finally {
    process.exit(0);  
  }
}


process.on("SIGINT", shutdown);  
process.on("SIGTERM", shutdown); 

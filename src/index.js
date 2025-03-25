const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();
const cookieParser = require("cookie-parser");
const PORT = process.env.PORT || 9000;
const session = require("express-session");
const passport = require("passport");
const db = require('./config/db')
const prisma = require('./config/prismaClient')
const fileUpload = require("express-fileupload");
const authRoutes = require("./modules/authentication/routes/auth.routes");
// const membershipRoutes = require("./modules/Membership/routes/membershipRoutes");
const chatbotRoutes = require("./modules/Chatbot/routes/chatbot.routes");
const userRoute = require("./modules/User/routes/user.routes");

app.use(express.json());
app.use(fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/"
}));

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

require("../src/config/passport")(passport);

app.get("/", (req, res) => {
  res.send("Hello There!!!");
});

app.use("/api/auth", authRoutes);
// app.use("/api/membership", membershipRoutes);
app.use("/api/chatbot", chatbotRoutes);
app.use("/api/user", userRoute);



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
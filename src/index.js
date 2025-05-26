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

const authRoutes = require("../src/routes/auth/auth.routes");
const userRoutes = require("./routes/user/userRoutes");

const catalogRoutes = require('./routes/catalog/catalogRoutes');
const authMiddleware = require('./middleware/authMiddleware');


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
  }));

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

app.use("/api/auth", authRoutes);
app.use('/api', courseRoutes);
app.use("/api/user", userRoutes);


app.use('/api/users', userRoutes);
// app.use('/catalog', authMiddleware.verifyToken, catalogRoutes);
app.use('/api/catalogs', catalogRoutes);
// app.use('/api/catalogs', authMiddleware.verifyToken, catalogRoutes);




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
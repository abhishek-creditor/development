const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const {
  generateToken,
  clearToken,
  verifyOTP,
  sendOTP,
  storeOTP,
  getOTP,
  deleteOTP,
} = require("../../helpers/auth/auth.function.js");

const {
  createUser,
  findByEmail,
  updatePassword,
  checkEmailOrPhone,
} = require("../../dao/auth/auth.js");

// Register user and send OTP
const registerUser = async (req, res) => {
  try {
    const { email, phone } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const checkUser = await checkEmailOrPhone(email, phone);
    if (checkUser) {
      return res.status(400).json({
        message: `User already exists with email ${email} or phone ${phone}`,
      });
    }

    const storedOtp = await getOTP(email);
    if (storedOtp) {
      return res.status(400).json({
        message: `OTP already sent to ${email}, please verify`,
      });
    }

    const otp = crypto.randomInt(100000, 999999).toString();

    // Store OTP with 300 seconds TTL (5 minutes)
    await storeOTP(email, otp, 300);

    // Fire and forget send OTP email (do NOT await)
    sendOTP(email, otp).catch((err) => {
      console.error(`Error sending OTP email to ${email}:`, err);
    });

    res.status(201).json({
      success: true,
      message: `OTP sent to ${email}`,
    });
  } catch (error) {
    console.error(`Error on registration: `, error);
    if (error.name === "RedisError") {
      return res.status(500).json({ message: "Redis connection error", error });
    }
    return res.status(500).json({ message: "Internal server error", error });
  }
};

// Verify OTP and create user
const verifyOtp = async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      email,
      password,
      phone,
      gender,
      dob,
      otp,
      auth_provider = "local",
      provider_id,
    } = req.body;

    if (auth_provider === "local") {
      const verifyOtpResponse = await verifyOTP(otp, email);
      if (!verifyOtpResponse.success) {
        return res.status(400).json({ message: verifyOtpResponse.message });
      }
      await deleteOTP(email);
    }

    const hashedPassword =
      auth_provider === "local" ? await bcrypt.hash(password, 10) : null;

    const newUser = await createUser({
      first_name,
      last_name,
      email,
      password: hashedPassword,
      phone,
      gender,
      dob,
      auth_provider,
      provider_id: auth_provider === "google" ? provider_id : null,
    });

    const token = generateToken(res, { id: newUser.id, email: newUser.email });

    res.status(201).json({
      success: true,
      token,
      message: "User registered successfully",
    });
  } catch (err) {
    console.error(`Error on verifying OTP: ${err.message}`);
    return res.status(500).json({ message: `Error on verifying OTP: ${err.message}` });
  }
};

// Resend OTP if none active
const resendOtp = async (req, res) => {
  const { email } = req.body;

  try {
    const storedOtp = await getOTP(email);
    if (storedOtp) {
      return res.status(400).json({
        message: `OTP already sent to ${email}, please verify`,
      });
    }

    const otp = crypto.randomInt(100000, 999999).toString();

    // Store OTP with 300 seconds TTL (5 minutes)
    await storeOTP(email, otp, 300);

    // Fire and forget send OTP email (do NOT await)
    sendOTP(email, otp).catch((err) => {
      console.error(`Error sending OTP email to ${email}:`, err);
    });

    console.log(`OTP sent to ${email}: ${otp}`);
    return res.status(201).json({ message: `OTP sent to email: ${email}` });
  } catch (error) {
    console.error(`Error in resendOtp:`, error);
    return res.status(500).json({ message: "Internal server error", error });
  }
};

// Login user with email and password
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const existingUser = await findByEmail(email);
    if (!existingUser) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (existingUser.auth_provider === "google") {
      return res.status(400).json({ message: "Please use Google OAuth to login" });
    }

    const isCorrectPassword = await bcrypt.compare(password, existingUser.password || "");
    if (!isCorrectPassword) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = generateToken(res, {
      id: existingUser.id,
      email: existingUser.email,
      first_name: existingUser.first_name,
      last_name: existingUser.last_name,
      phone: existingUser.phone,
      gender: existingUser.gender,
    });

    return res.status(200).json({
      success: true,
      token,
      message: "User logged in successfully",
    });
  } catch (error) {
    console.error(`Error on login: ${error.message}`);
    return res.status(500).json({ message: "Internal server error", error: error.message });
  }
};

// Logout user and clear token
const logoutUser = async (req, res) => {
  try {
    clearToken(res);

    if (req.logout) {
      req.logout((err) => {
        if (err) {
          console.error(`Error logging out from passport session`, err);
        }
      });
    }
    return res.status(200).json({ message: "User logged out and token removed !" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error", error });
  }
};

// Forgot password: generate reset JWT token
const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await findByEmail(email);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const resetToken = jwt.sign({ email }, process.env.JWT_SECRET, {
      expiresIn: "5m",
    });

    res.json({ message: "Reset token generated", token: resetToken });
  } catch (error) {
    console.error(`Error in forgotPassword:`, error);
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
};

// Reset password with token verified email
const resetPassword = async (req, res) => {
  try {
    const { email } = req; // assume middleware added email after token verification
    const { password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const updatedUser = await updatePassword(email, hashedPassword);

    if (!updatedUser) {
      return res.status(500).json({ message: "Error updating password" });
    }

    res.json({ message: "Password updated successfully" });
  } catch (error) {
    console.error(`Error in resetPassword:`, error);
    res.status(500).json({ message: "Error updating password", error: error.message });
  }
};

module.exports = {
  registerUser,
  verifyOtp,
  resendOtp,
  loginUser,
  logoutUser,
  forgotPassword,
  resetPassword,
};

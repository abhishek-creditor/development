const User = require("../../../model/usermodel");
const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken');
const { generateOtp, sendOTP } = require("../function/function");
const OTP = require("../../../model/OTP");
const { generateToken, clearToken } = require("../function/function");

const registerUser = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    const existingUser = await User.findOne({
      $or: [{ email }, { phone }],
    });

    if (existingUser) {
      if (existingUser.email === email) {
        return res.status(400).json({
          message: `User already exists with email ${email}, please login`,
        });
      }
      if (existingUser.phone === phone) {
        return res
          .status(400)
          .json({ message: `Phone number ${phone} is already registered` });
      }
    }

    const otp = await generateOtp(email);
    await sendOTP(email, otp);
    return res.status(200).json({ message: "OTP sent to your email!" });
  } catch (error) {
    console.log(`Error on registration: `, error);
    return res.status(500).json({ message: "Internal server error", error });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email });
    console.log(existingUser);

    if (existingUser) {
      const isCorrectPssword = await bcrypt.compare(
        password,
        existingUser.password
      );
      if (isCorrectPssword) {
        generateToken(res, existingUser);
        return res
          .status(200)
          .json({ message: "User logged in and token added !" });
      } else {
        return res.status(400).json({
          message: `login credentials does not match`,
        });
      }
    }
    return res.status(400).json({
      message: `User does not exists with email ${email}, please register`,
    });
  } catch (error) {
    console.log(`Error on registration: `, error);
    return res.status(500).json({ message: "Internal server error", error });
  }
};

const logoutUser = async (req, res) => {
  try {
    clearToken(res);

    if(req.logout) {
      req.logout((err) => {
        if(err){
          console.log(`Error logging out from pasport session`, err)
        }
      })
    }
    return res
      .status(200)
      .json({ message: "User logged out and token removed !" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error", error });
  }
};

const verifyOTP = async (req, res) => {
  try {
    const { name, email, password, phone, gender, otp } = req.body;

    const otpRecord = await OTP.findOne({ email, otp });
    console.log(otpRecord, "otpRecord");

    if (!otpRecord) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    console.log('Everything good till now')
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log(hashedPassword, "hashedPassword");

    const newUser = new User({
      name,
      email,
      phone,
      password: hashedPassword,
      gender
    });
    console.log(newUser);
    generateToken(res, newUser);
    await newUser.save();

    await OTP.deleteOne({ email });

    res.status(201).json({ message: "User registered successfully!" });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong with otp verification",
      error: error.message,
    });
  }
};

const forgotPassword = async (req, res) => {
  const { email } = req.body;

  // Check if user exists
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  // Generate JWT token with expiration
  const resetToken = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '5m' });

  res.json({ message: 'Reset token generated', token: resetToken });

};

const resetPassword = async (req, res) => {
  const { password } = req.body;

  // Hash new password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Update password in the database
  await User.updateOne({ email: req.email }, { password: hashedPassword });

  res.json({ message: 'Password reset successful' });
};

module.exports = { registerUser, verifyOTP, loginUser, logoutUser , forgotPassword, resetPassword};

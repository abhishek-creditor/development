const User = require("../../../model/usermodel");
const bcrypt = require("bcryptjs");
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
    const { name, email, password, phone, otp } = req.body;

    const otpRecord = await OTP.findOne({ email, otp });

    if (!otpRecord) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      phone,
      password: hashedPassword,
      phone,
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

module.exports = { registerUser, verifyOTP, loginUser, logoutUser };

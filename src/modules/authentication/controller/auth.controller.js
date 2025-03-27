const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const {
  generateToken,
  clearToken,
  verifyOTP,
  sendOTP,
  storeOTP,
  getOTP,
  deleteOTP,
} = require("../function/function");
const {
  createUser,
  findByEmail,
  updatePassword,
  checkEmailOrPhone,
} = require("../../../model/usermodel");

const registerUser = async (req, res) => {
  try {
    const { email, phone } = req.body;

    const checkUser = await checkEmailOrPhone(email, phone);

    if (checkUser) {
      return res.status(400).json({
        message: `User already exists with email ${email}, please login`,
      });
    }

    const storedOtp = await getOTP(email);
    if (storedOtp) {
      return res.status(400).json({
        message: `OTP already sent to ${email}, please verify`,
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900009).toString();
    await storeOTP(email, otp);
    await sendOTP(email, otp);

    console.log(`OTP sent to ${email}: ${otp}`);
    res.status(201).json({
      success: true,
      message: `otp sent at mail :- ${email}`,
    });
  } catch (error) {
    console.log(`Error on registration: `, error);
    return res.status(500).json({ message: "Internal server error", error });
  }
};

// const verifyOtp = async (req, res) => {
//   try{
//     const { first_name, last_name, email, password, phone, gender, dob, otp } =
//     req.body;

//   const verifyOptResponse = await verifyOTP(otp, email);

//   if (!verifyOptResponse.success) {
//     return res.status(400).json({ message: verifyOptResponse.message });
//   }

//   const hashedPassword = await bcrypt.hash(password, 10);

//   const newUser = await createUser({
//     first_name,
//     last_name,
//     email,
//     phone,
//     password: hashedPassword,
//     gender: gender,
//     dob: dob,
//   });

//   const token = generateToken(res, { id: newUser.id, email: newUser.email });

//   await deleteOTP(email);

//   res.status(201).json({
//     success: true,
//     token: token,
//     message: "User registered successfully",
//   });
//   }
//   catch(err) {
//     console.log(`Error on verifying OTP : ${err.message}`);
//     return res.status(500).json({msg: `Error on verifying OTP`})
//   }
// };


const verifyOtp = async (req, res) => {
  try {
    const { first_name, last_name, email, password, phone, gender, dob, otp } = req.body;

    console.log("Received request for OTP verification:", { email, otp });

    const verifyOptResponse = await verifyOTP(otp, email);

    if (!verifyOptResponse.success) {
      console.log("OTP verification failed:", verifyOptResponse.message);
      return res.status(400).json({ message: verifyOptResponse.message });
    }

    console.log("OTP verification successful.");

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await createUser({
      first_name,
      last_name,
      email,
      phone,
      password: hashedPassword,
      gender,
      dob,
    });

    console.log("New user created:", newUser);

    const token = generateToken(res, { id: newUser.id, email: newUser.email });

    await deleteOTP(email);

    res.status(201).json({
      success: true,
      token: token,
      message: "User registered successfully",
    });
  } catch (err) {
    console.error(`Error on verifying OTP: ${err.message}`);
    return res.status(500).json({ msg: `Error on verifying OTP` });
  }
};



const resendOtp = async (req, res) => {
  const { email } = req.body;

  const storedOtp = await getOTP(email);
  if (storedOtp) {
    return res.status(400).json({
      message: `OTP already sent to ${email}, please verify`,
    });
  }

  const otp = Math.floor(100000 + Math.random() * 900009).toString();
  await storeOTP(email, otp);
  await sendOTP(email, otp);

  console.log(`OTP sent to ${email}: ${otp}`);
  return res.status(201).json({ message: `otp sent at mail :- ${email}` });
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await findByEmail(email);

    if (existingUser) {
      const isCorrectPssword = await bcrypt.compare(
        password,
        existingUser.password
      );
      if (isCorrectPssword) {
        const token = generateToken(res, existingUser);
        return res.status(200).json({
          success: true,
          token: token,
          message: "User logged in and token added !",
        });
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

    if (req.logout) {
      req.logout((err) => {
        if (err) {
          console.log(`Error logging out from pasport session`, err);
        }
      });
    }
    return res
      .status(200)
      .json({ message: "User logged out and token removed !" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error", error });
  }
};

const forgotPassword = async (req, res) => {
  const { email } = req.body;

  // Check if user exists
  const user = await findByEmail(email);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // Generate JWT token with expiration
  const resetToken = jwt.sign({ email }, process.env.JWT_SECRET, {
    expiresIn: "5m",
  });

  res.json({ message: "Reset token generated", token: resetToken });
};

const resetPassword = async (req, res) => {
  try {
    const { email } = req;
    const { password } = req.body;

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Update password
    const updatedUser = await updatePassword(email, hashedPassword);

    if (!updatedUser) {
      return res.status(500).json({ message: "Error updating password" });
    }

    res.json({ message: "Password updated successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating password", error: error.message });
  }
};

// Add checkAuthStatus here


module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  forgotPassword,
  resetPassword,
  verifyOtp,
  resendOtp
};
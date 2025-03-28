const { sendOTP } = require('../function/function');
const bcrypt = require('bcryptjs');
const multer = require('multer');
const cloudinary = require('../../../config/cloudinaryConfig');
const storage = multer.memoryStorage();
const upload = multer({ storage });
const { findByEmail, findUserById, updateUserProfileFunc, updateUserEmail, updatePassword, getUserDetailFunc} = require('../../../model/usermodel');
const { deleteOTP, storeOTP, getOTP } = require('../../authentication/function/function');


/* const getUserById = async (req, res) => {
  try{
    const {id} = req.user
     const user = await findUserById(id)

     if(!user){
       res.status(404).json({msg: "User not found"})
     }

     res.status(200).json({user})
  }
  catch(error){
    console.log(`Error on getting user by id : ${error.message}`)
    return res.status(500).json({"Error on getting user by id" : error.message})
  }
} */

const updateUserProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { first_name, last_name, phone, gender, email } = req.body;

    const userExist = await findUserById(userId);
    if (!userExist) {
      return res.status(404).json({ msg: "User not found" });
    }

    // Filtering out undefined fields
    const updates = {};
    if (first_name) updates.first_name = first_name;
    if (last_name) updates.last_name = last_name;
    if (phone) updates.phone = phone;
    if (gender) updates.gender = gender;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ msg: "No valid fields provided for update" });
    }

    const updatedUser = await updateUserProfileFunc(updates, userId);
    return res.status(200).json({ msg: "User updated successfully", updatedUser });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: `Error updating user profile: ${error.message}` });
  }
};



const updateUserProfileImage = async (req, res) => {
  try {
    if (!req.files || !req.files.image) {
      return res.status(400).json({ message: "No image file uploaded" });
    }

      const file = req.files.image; 
      const userId = req.user.id;

    const result = await cloudinary.uploader.upload(file.tempFilePath, {
      folder: 'profile-pictures',
      public_id: `${userId}`,
      resource_type: 'image',
    });

    const updates = { image: result.secure_url }

    const updatedUser = await updateUserProfileFunc(updates, userId);


    return res.status(200).json({
      msg: `Profile Picture updated successfully`,
      imageURL: result.secure_url,
      updatedUser,
    });

  } catch (error) {
    console.error('Error in updateUserProfileImage:', error);
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
};




const uploadeMiddleware = upload.single('image');

const updateEmail = async (req, res) => {
  try {
    const userId = req.user.id;
    const { email } = req.body;
    const userExist = await findUserById(userId);
    if (!userExist) {
      return res.status(404).json('User not found');
    }

    const otp = Math.floor(100000 + Math.random() * 900009).toString();
    await storeOTP(email, otp);
    console.log(`OTP for email verification`, otp)

    await sendOTP(email, otp);

    return res.status(200).json({ msg: "OTP sent to your email!" });
  } catch (error) {
    console.log(`Error in updateEmail: ${error}`);
    res.status(500).json(`Error in updateEmail: ${error}`);
  }
};

const verifyOTPForEmail = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const userId = req.user.id
    const otpRecord = await getOTP(email);

    const otpNumber = Number(otp);
    const otpRecordNumber = Number(otpRecord);

    if (isNaN(otpNumber) || isNaN(otpRecordNumber)) {
      return res.status(400).json('Invaid OTP format')
    }
    
        if(otpRecordNumber !== otpNumber) {
            return res.status(400).json('Invalid OTP');
        }
      
      
      await updateUserProfileFunc({email}, userId)
      await deleteOTP(email)
      const user = await findByEmail(email);
      res.status(201).json({msg: `Email updated successfully`, user});
    }
    catch(error) {
        console.log(`Error in verifyOTP: ${error}`);
        res.status(500).json(`Error in verifyOTP: ${error}`);
    }
}

const passwordUpdate = async (req, res) => {
  try {
    const { password, newPassword } = req.body;
    const userId = req.user.id;

    const userExist = await findUserById(userId);
    if (!userExist) {
      return res.status(404).json({ error: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, userExist.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Incorrect current password" });
    }

    const isSamePassword = await bcrypt.compare(newPassword, userExist.password);
    if (isSamePassword) {
      return res.status(400).json({ msg: "New password must be different from the old password" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    const updatedPassword = await updateUserProfileFunc({ password: hashedPassword }, IntUserId);

    res.status(200).json({ msg: "Password updated successfully", updatedPassword });
  } catch (error) {
    console.error(`Error in updatePassword: ${error.message}`);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const getUserDetails = async (req, res) => {
  try {
    const { id } = req.user;
    const user = await findUserById(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }
    res.status(200).json({
      success: true,
      user_details: user,
    });
  } catch (error) {
    console.log(error.message)
    res.status(500).json({ message: "Internal server error", Error : error.message });
  }
}

const getUserDetails2 = async (req, res) => {
  try {
    const userId = req.user.id; // Extract user ID from auth middleware

    const user = await getUserDetailFunc(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ success: true, user });
  } catch (error) {
    console.error("Error fetching user details:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { updateUserProfile, updateUserProfileImage, uploadeMiddleware, updateEmail, verifyOTPForEmail, passwordUpdate, getUserDetails, getUserDetails2 }
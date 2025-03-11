const User = require('../../../model/usermodel');
const { generateOtp, sendOTP } = require('../function/function');
const OTP = require("../../../model/OTP");
const bcrypt = require('bcryptjs');
const multer = require('multer');
const cloudinary = require('../../../config/cloudinaryConfig');
const storage = multer.memoryStorage();
const upload = multer({ storage });
const fs = require('fs');

const getUserById = async (req, res) => {
    try{
       console.log(req.user._id, "GET_USER_BY_ID")
       res.status(200).json(req.user);
    }
    catch(error) {
        console.log(`Error in getUserById: ${error}`);
        res.status(500).json(`Error in getUserById: ${error}`);
    }
}

const updateUserProfile = async (req, res) => {
    try{
      const userId = req.user._id;
      const { name, phone, gender} = req.body;
      const userExist = await User.findById(userId);
        if(!userExist) {
            return res.status(404).json('User not found');
        }
        const updatedUser = await User.findByIdAndUpdate(userId, {name, phone, gender}, {new: true, runValidators: true});
        res.status(200).json({ msg: `User profile updated`, updatedUser });
    }
    catch(error){
        console.log(`Error in updateUserProfile: ${error}`);
        res.status(500).json(`Error in updateUserProfile: ${error}`);
    }
}

const updateUserProfileImage = async (req, res) => {
    try {
    const file = req.files.image;
    const userId = req.user._id;
    console.log("UPDATE_USER_PROFILE_IMAGE", req.user)
    const result = cloudinary.uploader.upload(file.tempFilePath, {
        folder: 'profile-pictures',
        public_id: `${req.user._id}`,
        resource_type: 'image'
    });
 
    const updatedUser = await User.findByIdAndUpdate(userId, {image: (await result).secure_url}, {new: true, runValidators: true});

    fs.unlinkSync(file.tempFilePath);

     return res.status(200).json({msg: `Profile Picture updated successfully`, imageURL: result.secure_url, updatedUser});
    } catch (error) {
      console.error('Error in updateUserProfileImage:', error);
      return res.status(500).json({ message: 'Server error', error: error.message });
    }
  };

const uploadeMiddleware = upload.single('image');

const updateEmail = async (req, res) => {
    try{
       const userId = req.user._id;
       const { email } = req.body;
       const userExist = await User.findById(userId);
         if(!userExist) {
              return res.status(404).json('User not found');
         }

        const otp = await generateOtp(email);
        await sendOTP(email, otp);
      
        return res.status(200).json({msg: 'OTP sent to your email!'});
    }
    catch(error) {
        console.log(`Error in updateEmail: ${error}`);
        res.status(500).json(`Error in updateEmail: ${error}`);
    }
}

const verifyOTP = async (req, res) => {
    try{
     const {email, otp} = req.body;
     const otpRecord = await OTP.findOne({email, otp});

        if(!otpRecord){
            return res.status(400).json('Invalid OTP');
        }
     
      
      const newEmail = await User.findOneAndUpdate({_id: req.user._id}, {email})
      console.log('New Email', newEmail)
      await OTP.deleteOne({email});
      const user = await User.findOne({email});
      res.status(201).json({msg: `Email updated successfully`, user});
    }
    catch(error) {
        console.log(`Error in verifyOTP: ${error}`);
        res.status(500).json(`Error in verifyOTP: ${error}`);
    }
}

const updatePassword = async (req, res) => {
    try{
       const {userId} = req.params;
       const { password, newPassword } = req.body;
       const userExist = await User.findById(userId);
            if(!userExist) {
                return res.status(404).json('User not found');
            }
        const isMatch = await bcrypt.compare(password, userExist.password);
        if(!isMatch) {
            return res.status(400).json('Invalid password');
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);
        const updatedPassword = await User.findByIdAndUpdate(userId, {password: hashedPassword}, {new: true, runValidators: true});
        res.status(200).json({msg: `Password updated successfully`, updatedPassword});
    }
    catch(error) {
        console.log(`Error in updatePassword: ${error}`);
        res.status(500).json(`Error in updatePassword: ${error}`);
    }
}



module.exports = {
  getUserById,
  updateUserProfile,
  updateEmail,
  verifyOTP,
  updatePassword,
  updateUserProfileImage,
  uploadeMiddleware
};

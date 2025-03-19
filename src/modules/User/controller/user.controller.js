const { generateOtp, sendOTP } = require('../function/function');
const bcrypt = require('bcryptjs');
const multer = require('multer');
const cloudinary = require('../../../config/cloudinaryConfig');
const storage = multer.memoryStorage();
const upload = multer({ storage });
const fs = require('fs');
const { findByEmail, findUserById, updateUserProfileFunc, updateUserProfilePicFunc, updateUserEmail } = require('../../../model/usermodel');
const {  deleteOTP, storeOTP, getOTP } = require('../../authentication/function/function');


const getUserById = async (req, res) => {
  try{
    const {id} = req.user
    console.log(req.user, 'REQ.USER')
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
}

const updateUserProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, phone, gender } = req.body;

    const userExist = await findUserById(userId);
    if (!userExist) {
      return res.status(404).json({ msg: "User not found" });
    }

    // Filtering out undefined fields
    const updates = {};
    if (name) updates.name = name;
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



// const updateUserProfileImage = async (req, res) => {
//     try {
//     const file = req.files.image;
//     const userId = req.user.id;
//     console.log("UPDATE_USER_PROFILE_IMAGE", req.user)
//     const result = cloudinary.uploader.upload(file.tempFilePath, {
//         folder: 'profile-pictures',
//         public_id: `${userId}`,
//         resource_type: 'image'
//     });
 
//     const updatedUser = await updateUserProfilePicFunc(userId, (await result).secure_url)

//     fs.unlinkSync(file.tempFilePath);

//     console.log({msg: `Profile Picture updated successfully`, result})
//     return res.status(200).json({msg: `Profile Picture updated successfully`, imageURL: result.secure_url, updatedUser});
//     } catch (error) {
//       console.error('Error in updateUserProfileImage:', error);
//       return res.status(500).json({ message: 'Server error', error: error.message });
//     }
//   };



const updateUserProfileImage = async (req, res) => {
  try {
      if (!req.files || !req.files.image) {
          return res.status(400).json({ message: "No image file uploaded" });
      }

      const file = req.files.image; 
      const userId = req.user.id;

      console.log("UPDATE_USER_PROFILE_IMAGE", req.user);

      // using bufer (avoids temp file storage)
      const result = await cloudinary.uploader.upload(file.tempFilePath, {
          folder: 'profile-pictures',
          public_id: `${userId}`,
          resource_type: 'image',
      });

      const updatedUser = await updateUserProfilePicFunc(userId, result.secure_url);

      console.log({ msg: `Profile Picture updated successfully`, result });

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
    try{
       const userId = req.user.id;
       const { email } = req.body;
       const userExist = await findUserById(userId);
         if(!userExist) {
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

const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const userId = req.user.id
    const otpRecord = await getOTP(email);

        if(otpRecord !== otp) {
            return res.status(400).json('Invalid OTP');
        }
     
      
      const newEmail = await updateUserEmail(userId, email)
      console.log('New Email', newEmail)
      await deleteOTP(email)
      const user = await findByEmail(email);
      res.status(201).json({msg: `Email updated successfully`, user});
    }
    catch(error) {
        console.log(`Error in verifyOTP: ${error}`);
        res.status(500).json(`Error in verifyOTP: ${error}`);
    }
}

// const updatePassword = async (req, res) => {
//   try {
//     const { userId } = req.params;
//     const { password, newPassword } = req.body;
//     const userExist = await User.findById(userId);
//     if (!userExist) {
//       return res.status(404).json("User not found");
//     }
//     const isMatch = await bcrypt.compare(password, userExist.password);
//     if (!isMatch) {
//       return res.status(400).json("Invalid password");
//     }
//     const salt = await bcrypt.genSalt(10);
//     const hashedPassword = await bcrypt.hash(newPassword, salt);
//     const updatedPassword = await User.findByIdAndUpdate(
//       userId,
//       { password: hashedPassword },
//       { new: true, runValidators: true }
//     );
//     res
//       .status(200)
//       .json({ msg: `Password updated successfully`, updatedPassword });
//   } catch (error) {
//     console.log(`Error in updatePassword: ${error}`);
//     res.status(500).json(`Error in updatePassword: ${error}`);
//   }
// };



module.exports = { getUserById, updateUserProfile, updateUserProfileImage, uploadeMiddleware, updateEmail, verifyOTP}
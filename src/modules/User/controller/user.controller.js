const User = require('../../../model/usermodel');
const mongoose = require('mongoose');
const { generateOtp, sendOTP } = require('../function/function');
const OTP = require("../../../model/OTP");
const bcrypt = require('bcryptjs');

const getUserById = async (req, res) => {
    try{

       const newUserId = new mongoose.Types.ObjectId(req.user.id);

       if(req.user.role !== 'master_class_member') {
        return res.status(201).json({user: req.user})
       }
        const user = await User.aggregate([
        {
            $match: {
                _id: newUserId
            }
        },
        {
            $lookup: {
                from: 'memberships',
                localField: 'membershipId',
                foreignField: '_id',
                as: 'membership'
            }
        },
         {  
            $unwind: { path: '$membership' }
         }
       ])

       if(!user) {
           return res.status(404).json('User not found');
       }

       res.status(200).json({user});
    }
    catch(error) {
        console.log(`Error in getUserById: ${error}`);
        res.status(500).json(`Error in getUserById: ${error}`);
    }
}

const updateUserProfile = async (req, res) => {
    try{
      const {userId} = req.params;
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

const updateEmail = async (req, res) => {
    try{
       const userId = req.user.id;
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
     
      
      const newEmail = await User.findOneAndUpdate({_id: req.user.id}, {email})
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
  updatePassword
};

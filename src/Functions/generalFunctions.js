const mongoose = require("mongoose");
const User = require("../model/usermodel");

const getUserMember = async (userId) => {
    try {
        console.log("Fetching user membership...");

        const objectId = new mongoose.Types.ObjectId(userId);

        const user = await User.findById(objectId).select("-password -__v");

        if (!user) return null; 

        console.log("User role:", user.role);

        if (user.role !== "master_class_member") return user;

        const result = await User.aggregate([
            { $match: { _id: objectId } },
            {
                $lookup: {
                    from: "memberships", 
                    localField: "membershipId", 
                    foreignField: "_id", 
                    as: "membershipDetails"
                }
            },
            { $unwind: { path: "$membershipDetails", preserveNullAndEmptyArrays: true } },
            {
                $project: {
                    _id: 1,
                    name: 1,
                    email: 1,
                    phone: 1,
                    role: 1,
                    "membershipDetails.start_date": 1,
                    "membershipDetails.end_date": 1,
                    "membershipDetails.auto_renewal": 1
                }
            }
        ]);

        return result.length > 0 ? result[0] : user; 
    } catch (error) {
        console.error("Error fetching user data:", error);
        throw error;
    }
};

module.exports = { getUserMember };

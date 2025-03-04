const mongoose = require("mongoose");
const User = require("../model/usermodel");

const getUserMember = async (userId) => {
    try {
        console.log("Fetching user membership...");

        // Convert userId to ObjectId (important for MongoDB queries)
        const objectId = new mongoose.Types.ObjectId(userId);

        // Find the user first
        const user = await User.findById(objectId).select("-password -__v");

        if (!user) return null; // Return null if the user is not found

        console.log("User role:", user.role);

        // If the user is NOT a master_class_member, return only the user details
        if (user.role !== "master_class_member") return user;

        // If the user is a master_class_member, join the Membership details
        const result = await User.aggregate([
            { $match: { _id: objectId } },
            {
                $lookup: {
                    from: "memberships", // Target membership collection
                    localField: "membershipId", // Reference field in users
                    foreignField: "_id", // Field in membership collection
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

        return result.length > 0 ? result[0] : user; // Return aggregated user if found, else original user
    } catch (error) {
        console.error("Error fetching user data:", error);
        throw error;
    }
};

module.exports = { getUserMember };

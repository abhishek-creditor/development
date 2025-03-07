const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    phone: {
      type: Number,
      sparse: true,
    },
    role: {
      type: String,
      enum: ["admin", "fresh_user", "master_class_member"],
      default: "fresh_user",
    },
    authProvider: {
      type: String,
      enum: ["local", "google", "linkedin"],
      default: "local",
    },
    providerId: {
      type: String,
      unique: true,
      sparse: true,
    },
    image: {
      type: String,
    },
    membershipId : {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Membership',
      default: null
    },
    gender : {
      type: String,
      required: true,
      enum: ['male', 'female']
    }
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

module.exports = User;

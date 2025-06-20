const path = require('path');

// ✅ Explicitly load .env from project root
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const cloudinary = require('cloudinary').v2;

// ✅ Use loaded env variables
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// ✅ Optional debug check
console.log("✅ Cloudinary config loaded:");
console.log("Cloud Name:", process.env.CLOUDINARY_CLOUD_NAME);
console.log("API Key:", process.env.CLOUDINARY_API_KEY ? 'OK' : '❌ Missing');

module.exports = cloudinary;

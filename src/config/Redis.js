const Redis = require("ioredis");
require("dotenv").config();

const redisClient = new Redis({
  host: process.env.REDIS_HOST || "127.0.0.1",
  port: process.env.REDIS_PORT || 6379,
  password: process.env.REDIS_PASSWORD || null,
});

redisClient.on("connect", () => {
  console.log("Connected to Redis");
});

redisClient.on("error", (err) => {
  console.error("Redis connection error:", err);
});

redisClient.ping((err, result) => {
    if (err) {
      console.error("❌ Redis connection error:", err);
    } else {
      console.log(`✅ Redis is connected: ${result}`);
    }
  });
  

module.exports = redisClient;

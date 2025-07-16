const Redis = require("ioredis");
require("dotenv").config();

const redisClient = new Redis({
  url: process.env.REDIS_URL || "redis://127.0.0.1:6379",
  tls: process.env.REDIS_URL?.startsWith("rediss://") ? {} : undefined
});

redisClient.on("connect", () => {
  console.log("Connected to Redis");
});

redisClient.on("error", (err) => {
  console.error("Redis connection error:", err);
});

redisClient.ping().then((result) => {
  console.log(`Redis is connected: ${result}`);
}).catch((err) => {
  console.error("❌ Redis ping error:", err);
});

module.exports = redisClient;
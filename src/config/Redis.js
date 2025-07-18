// src/config/Redis.js
const redis = require('redis');
require('dotenv').config();

const redisClient = redis.createClient({
  url: process.env.REDIS_URL || 'redis://redis:10000'
});

redisClient.on('connect', () => {
  console.log('Connected to Redis instance!');
});

redisClient.on('error', (err) => {
  console.error('Redis error:', err);
});

module.exports = redisClient;
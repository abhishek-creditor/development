const redisClient = require('../config/redis');

function rateLimit(action, limit, windowSeconds) {
  return async (req, res, next) => {
    try {
      const user = req.user?.id || req.body?.email;
      if (!user) {
        return res.status(400).json({ message: "User identifier missing" });
      }

      const key = `limit:${action}:${user}`;
      let attempts = await redisClient.get(key);
      attempts = attempts ? parseInt(attempts, 10) : 0;

      if (attempts >= limit) {
        return res.status(429).json({
          message: `You already tried ${limit} times today. Please wait 24 hours before trying again.`,
        });
      }

      if (attempts === 0) {
        await redisClient.set(key, 1, "EX", windowSeconds);
      } else {
        await redisClient.multi()
          .incr(key)
          .expire(key, windowSeconds)
          .exec();
      }
    console.log(`Rate limit completed redis data stored`)
      next();
    } catch (err) {
      console.error("RateLimiter Error:", err);
      res.status(500).json({ message: "Internal Server Error" });
    }
  };
}

module.exports = rateLimit;

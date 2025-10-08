const redisClient = require('../config/redis');

/**
 * Invalidate all courses cache keys
 * @returns {Promise<void>}
 */
const invalidateAllCoursesCache = async () => {
  try {
    const cacheKeys = await redisClient.keys('all-courses:*');
    if (cacheKeys.length > 0) {
      await Promise.all(cacheKeys.map(key => redisClient.del(key)));
      console.log(`Invalidated ${cacheKeys.length} all-courses cache keys`);
    }
  } catch (redisError) {
    console.error('Redis error while invalidating all courses cache:', redisError);
    // Continue even if cache invalidation fails
  }
};

/**
 * Invalidate user-specific course cache
 * @param {string} userId - The user ID
 * @returns {Promise<void>}
 */
const invalidateUserCoursesCache = async (userId) => {
  try {
    const cacheKey = `user-courses:${userId}`;
    await redisClient.del(cacheKey);
    console.log(`Invalidated user courses cache for user: ${userId}`);
  } catch (redisError) {
    console.error('Redis error while invalidating user courses cache:', redisError);
    // Continue even if cache invalidation fails
  }
};

/**
 * Generate cache key for all courses with filters
 * @param {Object} filters - Query filters
 * @returns {string} Cache key
 */
const generateAllCoursesCacheKey = (filters) => {
  const filterString = Object.keys(filters).length > 0 
    ? Object.entries(filters).sort().map(([key, value]) => `${key}:${value}`).join('|')
    : 'all';
  return `all-courses:${filterString}`;
};

/**
 * Set cache with TTL
 * @param {string} key - Cache key
 * @param {any} data - Data to cache
 * @param {number} ttl - Time to live in seconds (default: 3600)
 * @returns {Promise<void>}
 */
const setCache = async (key, data, ttl = 3600) => {
  try {
    await redisClient.setEx(key, ttl, JSON.stringify(data));
    console.log(`Cache stored for key: ${key} with TTL: ${ttl}s`);
  } catch (redisError) {
    console.error('Redis error while storing cache:', redisError);
    // Continue even if caching fails
  }
};

/**
 * Get cache data
 * @param {string} key - Cache key
 * @returns {Promise<any|null>} Cached data or null if not found
 */
const getCache = async (key) => {
  try {
    const data = await redisClient.get(key);
    return data ? JSON.parse(data) : null;
  } catch (redisError) {
    console.error('Redis error while getting cache:', redisError);
    return null;
  }
};

module.exports = {
  invalidateAllCoursesCache,
  invalidateUserCoursesCache,
  generateAllCoursesCacheKey,
  setCache,
  getCache
};

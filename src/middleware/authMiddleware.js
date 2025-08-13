const jwt = require("jsonwebtoken");
const { findUserRoles } = require("../dao/auth/auth");
const redisClient = require("../config/redis");

const verifyToken = async (req, res, next) => {
  try {
      let accessToken = req.cookies?.accessToken;

      // console.log('ACCESS TOKEN', accessToken)
      if (!accessToken && req.headers.authorization?.startsWith("Bearer ")) {
          accessToken = req.headers.authorization.split(" ")[1];
      }

      if (!accessToken) {
          return res.status(401).json({ message: "Access token missing" });
      }

      try {
          const decoded = jwt.verify(accessToken, process.env.JWT_ACCESS_SECRET);
          req.user = decoded;
          return next();
      } catch (err) {
          if (err.name !== "TokenExpiredError") {
              return res.status(403).json({ message: "Invalid access token" });
          }
      }

      // ✅ If access token expired, check refresh token
      let refreshToken = req.cookies?.refreshToken;
      if (!refreshToken && req.headers["x-refresh-token"]) {
          refreshToken = req.headers["x-refresh-token"];
      }

      if (!refreshToken) {
          return res.status(401).json({ message: "Refresh token missing, please log in again" });
      }

      // Verify refresh token
      const decodedRefresh = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

      // Check refresh token in DB
      const storedToken = await prisma.refreshToken.findFirst({
          where: {
              tokenHash: refreshToken,
              userId: decodedRefresh.id,
              revoked: false,
              expiresAt: { gt: new Date() }
          }
      });

      if (!storedToken) {
          return res.status(403).json({ message: "Refresh token invalid or expired" });
      }

      // ✅ Generate new access token
      const newAccessToken = jwt.sign(
          { id: decodedRefresh.id, email: decodedRefresh.email },
          process.env.JWT_ACCESS_SECRET,
          { expiresIn: process.env.JWT_ACCESS_EXPIRY || "15m" }
      );

      // Send new token in cookies
      res.cookie("accessToken", newAccessToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
      });

      req.user = decodedRefresh;
      next();

  } catch (error) {
      console.error("Token verification error:", error);
      return res.status(500).json({ message: "Internal server error" });
  }
};

const accessTo = (...allowedRoles) => {
  return async (req, res, next) => {
    try {
      // Validate allowedRoles
      if (!allowedRoles.length) {
        return res.status(500).json({ message: 'Server error: No roles specified for access' });
      }

      // Check if user is authenticated
      if (!req.user) {
        return res.status(401).json({ message: 'Unauthorized: Please log in' });
      }

      // Fetch user roles
      let roles = await redisClient.get(`user_roles_${req.user.id}`);

        if (!roles) {
            roles = await findUserRoles(req.user.id);
            redisClient.set(`user_roles_${req.user.id}`, JSON.stringify(roles), 'EX', 3600); 
            console.log(`User roles for ${req.user.id} cached successfully :  user_roles_${req.user.id}`);
        } else {
            roles =  JSON.parse(roles);
        }
        
      const userRoles = roles.map((r) => r.role);

      // Check if user has any allowed role
      const hasRole = allowedRoles.some((role) => userRoles.includes(role));
      if (!hasRole) {
        return res.status(403).json({
          message: `Forbidden: Access restricted to ${allowedRoles.join(', ')} roles`,
        });
      }

      next();
    } catch (error) {
      console.error(`AccessTo middleware error: ${error.message}`);
      return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  };
};


module.exports = { verifyToken, accessTo};
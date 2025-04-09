const jwt = require("jsonwebtoken");
const {getUserMember} = require("../Functions/generalFunctions")

// Midedleware to vaerify access token at the time of login
const verifyToken = async (req, res, next) => {
    const token = req.cookies?.token; // Fetch token from cookies

    if (!token) {
        return res.status(401).json({ message: "Access Denied! No token provided." });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(403).json({ message: "Session expired. Please log in again." });
        }
        return res.status(403).json({ message: "Invalid token." });
    }
};


const restrictTo = (...allowedRoles) => {
    return (req, res, next) => {
        if(!req.user || !req.user.role) {
            return res.status(403).json({msg: `User role not found. Access denied`});
        }

        if(!allowedRoles.includes(req.user.role)){
            return res.status(403).json({msg: `You do not have permission to perform this action`});
        }
        
        next();
    }
}

module.exports = { verifyToken, restrictTo};
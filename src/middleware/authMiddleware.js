const jwt = require("jsonwebtoken");
const {getUserMember} = require("../Functions/generalFunctions")

// Midedleware to vaerify access token at the time of login
const verifyToken = async (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: "Access Denied! No token provided." });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log('DECODED_ID', decoded.id)
        const res = await getUserMember(decoded.id);
        console.log('USER_MEMBERSHIPT_DETAIL', res)
        req.user = res;      
        next();
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            res.clearCookie("token", {
                httpOnly: true,
                // secure: false,
                // sameSite: "Lax",
            });
            return res.status(403).json({ message: "Session expired. Please log in again." });
        }
        return res.status(403).json({ message: "Invalid token." });
    }
};

module.exports = { verifyToken };
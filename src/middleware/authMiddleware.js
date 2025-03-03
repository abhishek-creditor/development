const jwt = require("jsonwebtoken");

// Midedleware to vaerify access token at the time of login
const verifyToken = (req, res, next) => {
    const token = req.cookies.token;

    console.log('COOKIE-TOKEN', token)

    if (!token) {
        return res.status(401).json({ message: "Access Denied! No token provided." });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Attach user data to request
        next();
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            res.clearCookie("token", {
                httpOnly: true,
                secure: false,
                sameSite: "Lax",
            });
            return res.status(403).json({ message: "Session expired. Please log in again." });
        }
        return res.status(403).json({ message: "Invalid token." });
    }
};



module.exports = { verifyToken };
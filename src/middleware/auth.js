const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();


exports.auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("Decoded JWT:", decoded); 

    const user = await prisma.users.findUnique({
      where: { id: decoded.id }  
    });

    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Auth error:", error.message);
    res.status(401).json({ message: 'Invalid authentication token' });
  }
};


exports.adminAuth = async (req, res, next) => {
  try {
    await exports.auth(req, res, async () => {
      const role = await prisma.user_roles.findFirst({
        where: {
          user_id: req.user.id,
          role: 'ADMIN'
        }
      });

      if (!role) {
        return res.status(403).json({ message: 'Admin access required' });
      }

      next();
    });
  } catch (error) {
    console.error("AdminAuth error:", error.message);
    res.status(401).json({ message: 'Invalid authentication token' });
  }
};

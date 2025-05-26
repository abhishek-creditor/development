const jwt = require('jsonwebtoken');
const { prisma } = require('../config/prismaClient');
const { findUserById } = require('../dao/auth/auth');

const setupSockets = (io) => {
    io.use( async (socket, next) => {
        const token = socket.handshake.auth.token;
        if (!token) {
            return next(new Error('Authentication error: No token provied'));
        }
        
        try{
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const user = await findUserById(decoded.userId);

            if (!user) {
                return next(new Error('Authentication error: User not found'));
            }

            socket.user = {
                id: user.id,
                first_name: user.first_name,
                last_name: user.last_name,
                role: user.user_roles[0].role,
            };
            next();
        }
        catch(err){
            console.error('Socket authentication error:', err.message);
            return next(new Error('Authentication error: Invalid token'));
        }
    });

    io.on('connection', (socket) => {
        console.log(`User connected: ${socket.user.first_name} ${socket.user.last_name}`);
        socket.on('testConnection', () => {
            socket.emit('testResponse', { message: `Hello ${socket.user.first_name}, socket server is working!`})
        })
        socket.on('disconnect', () => {
            console.log(`User disconnected: ${socket.user.first_name}, id - ${socket.user.id}`);
        });
    });
};


module.exports = setupSockets;
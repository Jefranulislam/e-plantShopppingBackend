const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/config');

// JWT Authentication middleware
const authenticateJWT = (req, res, next) => {
    const authHeader = req.headers.authorization;
    
    if (authHeader) {
        const token = authHeader.split(' ')[1]; // Bearer <token>
        
        jwt.verify(token, JWT_SECRET, (err, user) => {
            if (err) {
                return res.status(403).json({ 
                    error: 'Forbidden', 
                    message: 'Invalid or expired token' 
                });
            }
            req.user = user;
            next();
        });
    } else {
        return res.status(401).json({ 
            error: 'Unauthorized', 
            message: 'Access token is missing' 
        });
    }
};

// Session Authentication middleware
const authenticateSession = (req, res, next) => {
    if (req.session && req.session.userId) {
        req.user = { userId: req.session.userId, username: req.session.username };
        next();
    } else {
        return res.status(401).json({ 
            error: 'Unauthorized', 
            message: 'Please log in to access this resource' 
        });
    }
};

// Combined authentication - accepts either JWT or Session
const authenticate = (req, res, next) => {
    // Try JWT first
    const authHeader = req.headers.authorization;
    
    if (authHeader) {
        const token = authHeader.split(' ')[1];
        jwt.verify(token, JWT_SECRET, (err, user) => {
            if (err) {
                // If JWT fails, try session
                return authenticateSession(req, res, next);
            }
            req.user = user;
            next();
        });
    } else {
        // No JWT, try session
        authenticateSession(req, res, next);
    }
};

module.exports = {
    authenticateJWT,
    authenticateSession,
    authenticate
};
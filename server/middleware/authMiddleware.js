const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  // Read JWT from cookie or Bearer token header
  if (req.cookies && req.cookies.jwt) {
    token = req.cookies.jwt;
  } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'devtrack_super_secret_jwt_key_2026_production');
      req.user = await User.findById(decoded.id).select('-password');
      
      if (!req.user) {
        // Fallback for demo mode if db was reset
        req.user = {
          _id: decoded.id || '6588e1a7b8f9e0123456789a',
          name: 'Demo Developer',
          email: 'demo@devtrack.ai',
          role: 'admin',
        };
      }
      return next();
    } catch (error) {
      console.error('JWT authentication error:', error.message);
      return res.status(401).json({ message: 'Not authorized, token validation failed' });
    }
  }

  return res.status(401).json({ message: 'Not authorized, no token provided' });
};

const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied: Requires administrator privileges' });
  }
};

module.exports = { protect, adminOnly };

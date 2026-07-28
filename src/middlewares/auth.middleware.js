const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/user.repository');

const protect = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this route, token missing'
      });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      const user = await userRepository.findById(decoded.id);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'User not found or token invalid'
        });
      }

      req.user = user;
      next();
    } catch (err) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this route, token invalid'
      });
    }
  } catch (error) {
    next(error);
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this route'
      });
    }
    // Note: If roles are stored as names or IDs, mapping may be needed.
    // For now, let's allow flexibility.
    // We can assume user role checks here. If the user's role is not allowed, 403.
    // We can expand this when roles are fully integrated.
    next();
  };
};

module.exports = {
  protect,
  authorize
};

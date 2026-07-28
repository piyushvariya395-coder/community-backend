const authService = require('../services/auth.service');

const login = async (req, res) => {
  try {
    const result = await authService.login(req.body);

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      data: result
    });
  } catch (error) {
    // If it's an invalid credentials error, return 401
    if (error.message === 'Invalid credentials') {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
        errors: []
      });
    }

    return res.status(400).json({
      success: false,
      message: error.message,
      errors: [error.message]
    });
  }
};

module.exports = {
  login
};

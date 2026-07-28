const userRepository = require('../repositories/user.repository');
const { validateLogin } = require('../validators/auth.validator');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

class AuthService {
  async login(data) {
    const validationResult = validateLogin(data);
    if (!validationResult.success) {
      const errors = validationResult.error.errors.map(e => e.message);
      throw new Error(errors.join(', '));
    }

    const { email, password } = data;

    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error('Invalid credentials');
    }

    const payload = {
      id: user.id,
      email: user.email,
      roleId: user.roleId
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '1d'
    });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        roleId: user.roleId
      }
    };
  }
}

module.exports = new AuthService();

const User = require('../models/user.model');

class UserRepository {
  async findByEmail(email) {
    return await User.findOne({ where: { email } });
  }

  async findById(id) {
    return await User.findByPk(id);
  }

  async create(data) {
    return await User.create(data);
  }
}

module.exports = new UserRepository();

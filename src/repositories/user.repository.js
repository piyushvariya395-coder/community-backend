const User = require('../models/user.model');
const Role = require('../models/role.model');

class UserRepository {
  async findByEmail(email) {
    return await User.findOne({ 
      where: { email },
      include: [{ model: Role, as: 'role' }]
    });
  }

  async findById(id) {
    return await User.findByPk(id, {
      include: [{ model: Role, as: 'role' }]
    });
  }

  async create(data) {
    return await User.create(data);
  }

  async findAndCountAll(query = {}) {
    return await User.findAndCountAll({
      ...query,
      include: [{ model: Role, as: 'role' }]
    });
  }

  async update(id, data) {
    const user = await User.findByPk(id);
    if (!user) return null;
    return await user.update(data);
  }

  async delete(id) {
    const user = await User.findByPk(id);
    if (!user) return null;
    await user.destroy();
    return true;
  }
}

module.exports = new UserRepository();

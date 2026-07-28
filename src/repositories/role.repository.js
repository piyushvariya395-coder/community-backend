const Role = require('../models/role.model');

class RoleRepository {
  async create(data) {
    return await Role.create(data);
  }

  async findAndCountAll(query = {}) {
    return await Role.findAndCountAll(query);
  }

  async findAll(query = {}) {
    return await Role.findAll(query);
  }

  async findById(id) {
    return await Role.findByPk(id);
  }

  async update(id, data) {
    const role = await Role.findByPk(id);
    if (!role) return null;
    return await role.update(data);
  }

  async delete(id) {
    const role = await Role.findByPk(id);
    if (!role) return null;
    await role.destroy();
    return true;
  }
}

module.exports = new RoleRepository();

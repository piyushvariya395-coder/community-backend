const Designation = require('../models/designation.model');
const Role = require('../models/role.model');

class DesignationRepository {
  async create(data) {
    return await Designation.create(data);
  }

  async findAndCountAll(query = {}) {
    return await Designation.findAndCountAll({
      ...query,
      include: [{ model: Role, as: 'role' }]
    });
  }

  async findById(id) {
    return await Designation.findByPk(id, {
      include: [{ model: Role, as: 'role' }]
    });
  }

  async update(id, data) {
    const designation = await Designation.findByPk(id);
    if (!designation) return null;
    return await designation.update(data);
  }

  async delete(id) {
    const designation = await Designation.findByPk(id);
    if (!designation) return null;
    await designation.destroy();
    return true;
  }
}

module.exports = new DesignationRepository();

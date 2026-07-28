const MemberType = require('../models/memberType.model');

class MemberTypeRepository {
  async create(data) {
    return await MemberType.create(data);
  }

  async findAll(query = {}) {
    return await MemberType.findAll(query);
  }

  async findAndCountAll(query = {}) {
    return await MemberType.findAndCountAll(query);
  }

  async findById(id) {
    return await MemberType.findByPk(id);
  }

  async update(id, data) {
    const memberType = await this.findById(id);
    if (!memberType) return null;
    return await memberType.update(data);
  }

  async delete(id) {
    const memberType = await this.findById(id);
    if (!memberType) return null;
    await memberType.destroy();
    return true;
  }
}

module.exports = new MemberTypeRepository();

const MembershipCategory = require('../models/membershipCategory.model');

class MembershipCategoryRepository {
  async create(data) {
    return await MembershipCategory.create(data);
  }

  async findAll(query = {}) {
    return await MembershipCategory.findAll(query);
  }

  async findAndCountAll(query = {}) {
    return await MembershipCategory.findAndCountAll(query);
  }

  async findById(id) {
    return await MembershipCategory.findByPk(id);
  }

  async update(id, data) {
    const category = await this.findById(id);
    if (!category) return null;
    return await category.update(data);
  }

  async delete(id) {
    const category = await this.findById(id);
    if (!category) return null;
    await category.destroy();
    return true;
  }
}

module.exports = new MembershipCategoryRepository();

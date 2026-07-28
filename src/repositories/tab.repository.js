const Tab = require('../models/tab.model');

class TabRepository {
  async create(data) {
    return await Tab.create(data);
  }

  async findAndCountAll(query = {}) {
    return await Tab.findAndCountAll(query);
  }

  async findAll(query = {}) {
    return await Tab.findAll(query);
  }

  async findById(id) {
    return await Tab.findByPk(id);
  }

  async update(id, data) {
    const tab = await Tab.findByPk(id);
    if (!tab) return null;
    return await tab.update(data);
  }

  async delete(id) {
    const tab = await Tab.findByPk(id);
    if (!tab) return null;
    await tab.destroy();
    return true;
  }
}

module.exports = new TabRepository();

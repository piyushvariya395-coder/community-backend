const BesanuTemplate = require('../models/besanuTemplate.model');

class BesanuTemplateRepository {
  async create(data) {
    return await BesanuTemplate.create(data);
  }

  async findAndCountAll(options) {
    return await BesanuTemplate.findAndCountAll(options);
  }

  async findById(id) {
    return await BesanuTemplate.findByPk(id);
  }

  async update(id, data) {
    const template = await BesanuTemplate.findByPk(id);
    if (!template) return null;
    return await template.update(data);
  }

  async delete(id) {
    const template = await BesanuTemplate.findByPk(id);
    if (!template) return false;
    await template.destroy();
    return true;
  }
}

module.exports = new BesanuTemplateRepository();

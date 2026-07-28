const Field = require('../models/field.model');
const FieldOption = require('../models/fieldOption.model');

class FieldRepository {
  async create(data) {
    return await Field.create(data);
  }

  async findAndCountAll(query = {}) {
    return await Field.findAndCountAll(query);
  }

  async findById(id) {
    return await Field.findByPk(id, { include: ['options'] });
  }

  async update(id, data) {
    const field = await Field.findByPk(id);
    if (!field) return null;
    return await field.update(data);
  }

  async delete(id) {
    const field = await Field.findByPk(id);
    if (!field) return null;
    await field.destroy();
    return true;
  }

  // Field Options
  async createOptions(options) {
    return await FieldOption.bulkCreate(options);
  }

  async deleteOptionsByFieldId(fieldId) {
    return await FieldOption.destroy({ where: { fieldId } });
  }
}

module.exports = new FieldRepository();

const ProjectSetting = require('../models/projectSetting.model');
const Field = require('../models/field.model');
const FieldOption = require('../models/fieldOption.model');

class ProjectSettingRepository {
  async create(data) {
    return await ProjectSetting.create(data);
  }

  async findAndCountAll(query = {}) {
    return await ProjectSetting.findAndCountAll(query);
  }

  async findById(id) {
    return await ProjectSetting.findByPk(id, {
      include: [{
        model: Field,
        as: 'field',
        include: ['options']
      }]
    });
  }

  async update(id, data) {
    const setting = await ProjectSetting.findByPk(id);
    if (!setting) return null;
    return await setting.update(data);
  }

  async delete(id) {
    const setting = await ProjectSetting.findByPk(id);
    if (!setting) return null;
    await setting.destroy();
    return true;
  }
}

module.exports = new ProjectSettingRepository();

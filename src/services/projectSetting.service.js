const projectSettingRepository = require('../repositories/projectSetting.repository');
const { validateProjectSetting } = require('../validators/projectSetting.validator');
const Field = require('../models/field.model');
const FieldOption = require('../models/fieldOption.model');

class ProjectSettingService {
  async createSetting(data, user) {
    const validationResult = validateProjectSetting(data);
    if (!validationResult.success) {
      throw new Error(`Validation failed: ${validationResult.error.errors.map(e => e.message).join(', ')}`);
    }

    const payload = {
      ...data,
      createdBy: user ? user.id : 'system',
    };

    const setting = await projectSettingRepository.create(payload);
    return await projectSettingRepository.findById(setting.id);
  }

  async getSettings(query) {
    const { page = 1, limit = 25, entityType } = query;
    const offset = (page - 1) * limit;

    const includeOptions = [{
      model: Field,
      as: 'field',
      include: ['options']
    }];

    const whereClause = entityType ? { entityType } : {};

    const { rows, count } = await projectSettingRepository.findAndCountAll({
      where: whereClause,
      include: includeOptions,
      order: [
        ['sectionName', 'ASC'],
        ['displayOrder', 'ASC'],
        ['createdAt', 'DESC']
      ],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    return {
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit)
      }
    };
  }

  async updateSetting(id, data, user) {
    const validationResult = validateProjectSetting(data);
    if (!validationResult.success) {
      throw new Error(`Validation failed: ${validationResult.error.errors.map(e => e.message).join(', ')}`);
    }

    const payload = {
      ...data,
      updatedBy: user ? user.id : 'system',
    };

    const setting = await projectSettingRepository.update(id, payload);
    if (!setting) throw new Error('Project Setting not found');

    return await projectSettingRepository.findById(id);
  }

  async deleteSetting(id) {
    const isDeleted = await projectSettingRepository.delete(id);
    if (!isDeleted) throw new Error('Project Setting not found');
    return isDeleted;
  }
}

module.exports = new ProjectSettingService();

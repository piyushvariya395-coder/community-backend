const besanuTemplateRepository = require('../repositories/besanuTemplate.repository');
const { validateBesanuTemplate } = require('../validators/besanuTemplate.validator');

class BesanuTemplateService {
  async createTemplate(data, user) {
    const validationResult = validateBesanuTemplate(data);
    if (!validationResult.success) {
      throw new Error(`Validation failed: ${validationResult.error.errors.map(e => e.message).join(', ')}`);
    }

    const payload = {
      ...data,
      createdBy: user ? user.id : 'system',
    };

    return await besanuTemplateRepository.create(payload);
  }

  async getTemplates(query) {
    const { page = 1, limit = 25, search = '' } = query;
    const offset = (page - 1) * limit;

    const { Op } = require('sequelize');
    const whereClause = search
      ? {
          templateName: { [Op.like]: `%${search}%` }
        }
      : {};

    const { rows, count } = await besanuTemplateRepository.findAndCountAll({
      where: whereClause,
      order: [['createdAt', 'DESC']],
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

  async getTemplateById(id) {
    const template = await besanuTemplateRepository.findById(id);
    if (!template) throw new Error('Template not found');
    return template;
  }

  async updateTemplate(id, data, user) {
    const validationResult = validateBesanuTemplate(data);
    if (!validationResult.success) {
      throw new Error(`Validation failed: ${validationResult.error.errors.map(e => e.message).join(', ')}`);
    }

    const payload = {
      ...data,
      updatedBy: user ? user.id : 'system',
    };

    const template = await besanuTemplateRepository.update(id, payload);
    if (!template) throw new Error('Template not found');
    return template;
  }

  async deleteTemplate(id) {
    const isDeleted = await besanuTemplateRepository.delete(id);
    if (!isDeleted) throw new Error('Template not found');
    return isDeleted;
  }
}

module.exports = new BesanuTemplateService();

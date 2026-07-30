const fieldRepository = require('../repositories/field.repository');
const { validateField } = require('../validators/field.validator');
const FieldOption = require('../models/fieldOption.model');

class FieldService {
  async createField(data, user) {
    const validationResult = validateField(data);
    if (!validationResult.success) {
      throw new Error(`Validation failed: ${validationResult.error.errors.map(e => e.message).join(', ')}`);
    }

    const payload = {
      ...data,
      createdBy: user ? user.id : 'system',
    };

    const field = await fieldRepository.create(payload);

    if (['dropdown', 'radio', 'checkbox', 'multiselect'].includes(data.type) && data.options && data.options.length > 0) {
      const fieldOptions = data.options.map((opt, index) => ({
        fieldId: field.id,
        label: opt.label,
        value: opt.value,
        sortOrder: index
      }));
      await fieldRepository.createOptions(fieldOptions);
    }

    return await fieldRepository.findById(field.id);
  }

  async getFields(query) {
    const { page = 1, limit = 25, entityType, search = '' } = query;
    const offset = (page - 1) * limit;

    const { Op } = require('sequelize');
    const searchClause = search
      ? {
          [Op.or]: [
            { name: { [Op.like]: `%${search}%` } },
            { label: { [Op.like]: `%${search}%` } },
            { description: { [Op.like]: `%${search}%` } },
          ]
        }
      : {};

    const whereClause = entityType 
      ? { entityType, ...searchClause } 
      : searchClause;

    const { rows, count } = await fieldRepository.findAndCountAll({
      where: whereClause,
      include: [{
        model: FieldOption,
        as: 'options'
      }],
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

  async updateField(id, data, user) {
    const validationResult = validateField(data);
    if (!validationResult.success) {
      throw new Error(`Validation failed: ${validationResult.error.errors.map(e => e.message).join(', ')}`);
    }

    const payload = {
      ...data,
      updatedBy: user ? user.id : 'system',
    };

    const field = await fieldRepository.update(id, payload);
    if (!field) throw new Error('Field not found');

    if (['dropdown', 'radio', 'checkbox', 'multiselect'].includes(data.type)) {
      await fieldRepository.deleteOptionsByFieldId(id);
      if (data.options && data.options.length > 0) {
        const fieldOptions = data.options.map((opt, index) => ({
          fieldId: id,
          label: opt.label,
          value: opt.value,
          sortOrder: index
        }));
        await fieldRepository.createOptions(fieldOptions);
      }
    } else {
      await fieldRepository.deleteOptionsByFieldId(id);
    }

    return await fieldRepository.findById(id);
  }

  async deleteField(id) {
    const isDeleted = await fieldRepository.delete(id);
    if (!isDeleted) throw new Error('Field not found');
    return isDeleted;
  }
}

module.exports = new FieldService();

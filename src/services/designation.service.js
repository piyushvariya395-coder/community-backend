const designationRepository = require('../repositories/designation.repository');
const { validateCreateDesignation, validateUpdateDesignation } = require('../validators/designation.validator');
const { Op } = require('sequelize');

class DesignationService {
  async createDesignation(data, currentUser) {
    const validationResult = validateCreateDesignation(data);
    if (!validationResult.success) {
      throw new Error(`Validation failed: ${validationResult.error.errors.map(e => e.message).join(', ')}`);
    }

    const validatedData = validationResult.data;
    const payload = {
      ...validatedData,
      createdBy: currentUser ? (currentUser.id || currentUser.email) : 'system',
    };

    return await designationRepository.create(payload);
  }

  async getDesignations(query) {
    const { page = 1, limit = 25, search = '' } = query;
    const offset = (page - 1) * limit;

    const whereClause = search
      ? {
          [Op.or]: [
            { name: { [Op.like]: `%${search}%` } },
            { type: { [Op.like]: `%${search}%` } },
            { level: { [Op.like]: `%${search}%` } },
          ],
        }
      : {};

    const { rows, count } = await designationRepository.findAndCountAll({
      where: whereClause,
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    return {
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit),
      },
    };
  }

  async getDesignationById(id) {
    const designation = await designationRepository.findById(id);
    if (!designation) throw new Error('Designation record not found');
    return designation;
  }

  async updateDesignation(id, data, currentUser) {
    const validationResult = validateUpdateDesignation(data);
    if (!validationResult.success) {
      throw new Error(`Validation failed: ${validationResult.error.errors.map(e => e.message).join(', ')}`);
    }

    const validatedData = validationResult.data;
    const payload = {
      ...validatedData,
      updatedBy: currentUser ? (currentUser.id || currentUser.email) : 'system',
    };

    const updated = await designationRepository.update(id, payload);
    if (!updated) throw new Error('Designation record not found');
    return updated;
  }

  async deleteDesignation(id) {
    const isDeleted = await designationRepository.delete(id);
    if (!isDeleted) throw new Error('Designation record not found');
    return isDeleted;
  }
}

module.exports = new DesignationService();

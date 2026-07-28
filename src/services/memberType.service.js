const memberTypeRepository = require('../repositories/memberType.repository');
const { validateMemberType } = require('../validators/memberType.validator');

class MemberTypeService {
  async createType(data, user) {
    const validationResult = validateMemberType(data);
    if (!validationResult.success) {
      throw new Error(`Validation failed: ${validationResult.error.errors.map(e => e.message).join(', ')}`);
    }

    const payload = {
      ...data,
      createdBy: user ? user.id : 'system',
    };

    return await memberTypeRepository.create(payload);
  }

  async getTypes(query) {
    const { page = 1, limit = 25 } = query;
    const offset = (page - 1) * limit;

    const { rows, count } = await memberTypeRepository.findAndCountAll({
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

  async getTypeById(id) {
    const type = await memberTypeRepository.findById(id);
    if (!type) throw new Error('Member Type not found');
    return type;
  }

  async updateType(id, data, user) {
    const validationResult = validateMemberType(data);
    if (!validationResult.success) {
      throw new Error(`Validation failed: ${validationResult.error.errors.map(e => e.message).join(', ')}`);
    }

    const payload = {
      ...data,
      updatedBy: user ? user.id : 'system',
    };

    const updatedType = await memberTypeRepository.update(id, payload);
    if (!updatedType) throw new Error('Member Type not found');
    return updatedType;
  }

  async deleteType(id) {
    const isDeleted = await memberTypeRepository.delete(id);
    if (!isDeleted) throw new Error('Member Type not found');
    return isDeleted;
  }
}

module.exports = new MemberTypeService();

const membershipCategoryRepository = require('../repositories/membershipCategory.repository');
const { validateMembershipCategory } = require('../validators/membershipCategory.validator');

class MembershipCategoryService {
  async createCategory(data, user) {
    const validationResult = validateMembershipCategory(data);
    if (!validationResult.success) {
      throw new Error(`Validation failed: ${validationResult.error.errors.map(e => e.message).join(', ')}`);
    }

    const payload = {
      ...data,
      createdBy: user ? user.id : 'system',
    };

    return await membershipCategoryRepository.create(payload);
  }

  async getCategories(query) {
    const { page = 1, limit = 25 } = query;
    const offset = (page - 1) * limit;

    const { rows, count } = await membershipCategoryRepository.findAndCountAll({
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

  async getCategoryById(id) {
    const category = await membershipCategoryRepository.findById(id);
    if (!category) throw new Error('Membership Category not found');
    return category;
  }

  async updateCategory(id, data, user) {
    const validationResult = validateMembershipCategory(data);
    if (!validationResult.success) {
      throw new Error(`Validation failed: ${validationResult.error.errors.map(e => e.message).join(', ')}`);
    }

    const payload = {
      ...data,
      updatedBy: user ? user.id : 'system',
    };

    const updatedCategory = await membershipCategoryRepository.update(id, payload);
    if (!updatedCategory) throw new Error('Membership Category not found');
    return updatedCategory;
  }

  async deleteCategory(id) {
    const isDeleted = await membershipCategoryRepository.delete(id);
    if (!isDeleted) throw new Error('Membership Category not found');
    return isDeleted;
  }
}

module.exports = new MembershipCategoryService();

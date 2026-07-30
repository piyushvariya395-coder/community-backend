const userRepository = require('../repositories/user.repository');
const { validateCreateUser, validateUpdateUser } = require('../validators/user.validator');
const { Op } = require('sequelize');

class UserService {
  async createUser(data, currentUser) {
    const validationResult = validateCreateUser(data);
    if (!validationResult.success) {
      throw new Error(`Validation failed: ${validationResult.error.errors.map(e => e.message).join(', ')}`);
    }

    const validatedData = validationResult.data;

    // Check if email already exists
    const existingUser = await userRepository.findByEmail(validatedData.email);
    if (existingUser) {
      throw new Error('Email is already registered');
    }

    const payload = {
      ...validatedData,
      createdBy: currentUser ? (currentUser.id || currentUser.email) : 'system',
    };

    return await userRepository.create(payload);
  }

  async getUsers(query) {
    const { page = 1, limit = 25, search = '' } = query;
    const offset = (page - 1) * limit;

    const whereClause = search
      ? {
          [Op.or]: [
            { userName: { [Op.like]: `%${search}%` } },
            { email: { [Op.like]: `%${search}%` } },
            { mobile: { [Op.like]: `%${search}%` } },
            { address: { [Op.like]: `%${search}%` } },
          ],
        }
      : {};

    const { rows, count } = await userRepository.findAndCountAll({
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

  async getUserById(id) {
    const user = await userRepository.findById(id);
    if (!user) throw new Error('User record not found');
    return user;
  }

  async updateUser(id, data, currentUser) {
    const validationResult = validateUpdateUser(data);
    if (!validationResult.success) {
      throw new Error(`Validation failed: ${validationResult.error.errors.map(e => e.message).join(', ')}`);
    }

    const validatedData = validationResult.data;

    if (validatedData.email) {
      const existingUser = await userRepository.findByEmail(validatedData.email);
      if (existingUser && existingUser.id !== id) {
        throw new Error('Email is already registered by another user');
      }
    }

    const payload = {
      ...validatedData,
      updatedBy: currentUser ? (currentUser.id || currentUser.email) : 'system',
    };

    const updated = await userRepository.update(id, payload);
    if (!updated) throw new Error('User record not found');
    return updated;
  }

  async deleteUser(id) {
    const isDeleted = await userRepository.delete(id);
    if (!isDeleted) throw new Error('User record not found');
    return isDeleted;
  }
}

module.exports = new UserService();

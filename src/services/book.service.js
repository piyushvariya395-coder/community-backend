const bookRepository = require('../repositories/book.repository');
const { validateBook } = require('../validators/book.validator');

class BookService {
  async createBook(data, user) {
    const validationResult = validateBook(data);
    if (!validationResult.success) {
      throw new Error(`Validation failed: ${validationResult.error.errors.map(e => e.message).join(', ')}`);
    }

    const payload = {
      ...data,
      createdBy: user ? user.id : 'system',
    };

    return await bookRepository.create(payload);
  }

  async getBooks(query) {
    const { page = 1, limit = 25, search = '' } = query;
    const offset = (page - 1) * limit;

    const { Op } = require('sequelize');
    const whereClause = search
      ? {
          bookType: { [Op.like]: `%${search}%` }
        }
      : {};

    const { rows, count } = await bookRepository.findAndCountAll({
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

  async getBookById(id) {
    const book = await bookRepository.findById(id);
    if (!book) throw new Error('Book not found');
    return book;
  }

  async updateBook(id, data, user) {
    const validationResult = validateBook(data);
    if (!validationResult.success) {
      throw new Error(`Validation failed: ${validationResult.error.errors.map(e => e.message).join(', ')}`);
    }

    const payload = {
      ...data,
      updatedBy: user ? user.id : 'system',
    };

    const book = await bookRepository.update(id, payload);
    if (!book) throw new Error('Book not found');
    return book;
  }

  async deleteBook(id) {
    const isDeleted = await bookRepository.delete(id);
    if (!isDeleted) throw new Error('Book not found');
    return isDeleted;
  }
}

module.exports = new BookService();

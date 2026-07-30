const Book = require('../models/book.model');

class BookRepository {
  async create(data) {
    return await Book.create(data);
  }

  async findAndCountAll(options) {
    return await Book.findAndCountAll(options);
  }

  async findById(id) {
    return await Book.findByPk(id);
  }

  async update(id, data) {
    const book = await Book.findByPk(id);
    if (!book) return null;
    return await book.update(data);
  }

  async delete(id) {
    const book = await Book.findByPk(id);
    if (!book) return false;
    await book.destroy();
    return true;
  }
}

module.exports = new BookRepository();

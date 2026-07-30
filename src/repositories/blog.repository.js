const Blog = require('../models/blog.model');

class BlogRepository {
  async create(data) {
    return await Blog.create(data);
  }

  async findAndCountAll(query = {}) {
    return await Blog.findAndCountAll(query);
  }

  async findById(id) {
    return await Blog.findByPk(id);
  }

  async update(id, data) {
    const blog = await Blog.findByPk(id);
    if (!blog) return null;
    return await blog.update(data);
  }

  async delete(id) {
    const blog = await Blog.findByPk(id);
    if (!blog) return null;
    await blog.destroy();
    return true;
  }
}

module.exports = new BlogRepository();

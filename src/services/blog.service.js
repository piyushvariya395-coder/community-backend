const blogRepository = require('../repositories/blog.repository');
const { validateBlog } = require('../validators/blog.validator');
const { Op } = require('sequelize');

class BlogService {
  generateSlug(title) {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  async createBlog(data, user) {
    const validationResult = validateBlog(data);
    if (!validationResult.success) {
      throw new Error(`Validation failed: ${validationResult.error.errors.map(e => e.message).join(', ')}`);
    }

    const validatedData = validationResult.data;
    const slug = validatedData.slug || this.generateSlug(validatedData.title);

    const payload = {
      ...validatedData,
      slug,
      createdBy: user ? (user.id || user.email) : 'system',
    };

    return await blogRepository.create(payload);
  }

  async getBlogs(query) {
    const { page = 1, limit = 25, search = '' } = query;
    const offset = (page - 1) * limit;

    const whereClause = search
      ? {
          [Op.or]: [
            { title: { [Op.like]: `%${search}%` } },
            { shortDescription: { [Op.like]: `%${search}%` } },
            { description: { [Op.like]: `%${search}%` } },
          ],
        }
      : {};

    const { rows, count } = await blogRepository.findAndCountAll({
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

  async getBlogById(id) {
    const blog = await blogRepository.findById(id);
    if (!blog) throw new Error('Blog record not found');
    return blog;
  }

  async updateBlog(id, data, user) {
    const validationResult = validateBlog(data);
    if (!validationResult.success) {
      throw new Error(`Validation failed: ${validationResult.error.errors.map(e => e.message).join(', ')}`);
    }

    const validatedData = validationResult.data;
    const slug = validatedData.slug || this.generateSlug(validatedData.title);

    const payload = {
      ...validatedData,
      slug,
      updatedBy: user ? (user.id || user.email) : 'system',
    };

    const updated = await blogRepository.update(id, payload);
    if (!updated) throw new Error('Blog record not found');
    return updated;
  }

  async deleteBlog(id) {
    const isDeleted = await blogRepository.delete(id);
    if (!isDeleted) throw new Error('Blog record not found');
    return isDeleted;
  }
}

module.exports = new BlogService();

const blogService = require('../services/blog.service');

exports.createBlog = async (req, res) => {
  try {
    const blog = await blogService.createBlog(req.body, req.user);
    res.status(201).json({
      success: true,
      message: 'Blog created successfully',
      data: blog,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
      errors: [error.message],
    });
  }
};

exports.getBlogs = async (req, res) => {
  try {
    const result = await blogService.getBlogs(req.query);
    res.status(200).json({
      success: true,
      message: 'Blogs fetched successfully',
      ...result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
      errors: [error.message],
    });
  }
};

exports.getBlogById = async (req, res) => {
  try {
    const blog = await blogService.getBlogById(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Blog fetched successfully',
      data: blog,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
      errors: [error.message],
    });
  }
};

exports.updateBlog = async (req, res) => {
  try {
    const blog = await blogService.updateBlog(req.params.id, req.body, req.user);
    res.status(200).json({
      success: true,
      message: 'Blog updated successfully',
      data: blog,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
      errors: [error.message],
    });
  }
};

exports.deleteBlog = async (req, res) => {
  try {
    await blogService.deleteBlog(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Blog deleted successfully',
      data: {},
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
      errors: [error.message],
    });
  }
};

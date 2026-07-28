const membershipCategoryService = require('../services/membershipCategory.service');

exports.createCategory = async (req, res) => {
  try {
    const category = await membershipCategoryService.createCategory(req.body, req.user);
    res.status(201).json({
      success: true,
      message: 'Membership Category created successfully',
      data: category,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, errors: [error.message] });
  }
};

exports.getCategories = async (req, res) => {
  try {
    const result = await membershipCategoryService.getCategories(req.query);
    res.status(200).json({
      success: true,
      message: 'Membership Categories fetched successfully',
      ...result,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message, errors: [error.message] });
  }
};

exports.getCategoryById = async (req, res) => {
  try {
    const category = await membershipCategoryService.getCategoryById(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Membership Category fetched successfully',
      data: category,
    });
  } catch (error) {
    res.status(404).json({ success: false, message: error.message, errors: [error.message] });
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const category = await membershipCategoryService.updateCategory(req.params.id, req.body, req.user);
    res.status(200).json({
      success: true,
      message: 'Membership Category updated successfully',
      data: category,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, errors: [error.message] });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    await membershipCategoryService.deleteCategory(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Membership Category deleted successfully',
      data: {},
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, errors: [error.message] });
  }
};

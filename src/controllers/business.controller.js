const businessService = require('../services/business.service');

exports.createBusiness = async (req, res, next) => {
  try {
    const userId = req.user ? req.user.id : 'system';
    const business = await businessService.createBusiness(req.body, userId);
    res.status(201).json({
      success: true,
      message: 'Business created successfully',
      data: business
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message,
      errors: error.errors || [error.message]
    });
  }
};

exports.getBusinessesByMember = async (req, res, next) => {
  try {
    const businesses = await businessService.getBusinessesByMember(req.params.memberId);
    res.status(200).json({
      success: true,
      message: 'Businesses fetched successfully',
      data: businesses
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message,
      errors: error.errors || [error.message]
    });
  }
};

exports.getBusinessById = async (req, res, next) => {
  try {
    const business = await businessService.getBusinessById(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Business details fetched successfully',
      data: business
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message,
      errors: error.errors || [error.message]
    });
  }
};

exports.updateBusiness = async (req, res, next) => {
  try {
    const userId = req.user ? req.user.id : 'system';
    const business = await businessService.updateBusiness(req.params.id, req.body, userId);
    res.status(200).json({
      success: true,
      message: 'Business updated successfully',
      data: business
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message,
      errors: error.errors || [error.message]
    });
  }
};

exports.deleteBusiness = async (req, res, next) => {
  try {
    await businessService.deleteBusiness(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Business deleted successfully',
      data: {}
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message,
      errors: error.errors || [error.message]
    });
  }
};

exports.getStandardFieldSuggestions = async (req, res, next) => {
  try {
    const suggestions = await businessService.getStandardFieldSuggestions(req.params.fieldName);
    res.status(200).json({
      success: true,
      data: suggestions
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message,
      errors: error.errors || [error.message]
    });
  }
};

exports.getAllBusinesses = async (req, res, next) => {
  try {
    const result = await businessService.getAllBusinesses(req.query);
    res.status(200).json({
      success: true,
      message: 'Businesses fetched successfully',
      data: result.businesses,
      pagination: result.pagination
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message,
      errors: error.errors || [error.message]
    });
  }
};

exports.getFieldSuggestions = async (req, res, next) => {
  try {
    const suggestions = await businessService.getFieldSuggestions(req.params.fieldId);
    res.status(200).json({
      success: true,
      data: suggestions
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message,
      errors: error.errors || [error.message]
    });
  }
};

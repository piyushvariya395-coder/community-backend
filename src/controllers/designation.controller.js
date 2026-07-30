const designationService = require('../services/designation.service');

exports.createDesignation = async (req, res, next) => {
  try {
    const designation = await designationService.createDesignation(req.body, req.user);
    res.status(201).json({
      success: true,
      message: 'Designation created successfully',
      data: designation,
    });
  } catch (error) {
    next(error);
  }
};

exports.getDesignations = async (req, res, next) => {
  try {
    const result = await designationService.getDesignations(req.query);
    res.status(200).json({
      success: true,
      message: 'Designations fetched successfully',
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

exports.getDesignationById = async (req, res, next) => {
  try {
    const designation = await designationService.getDesignationById(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Designation fetched successfully',
      data: designation,
    });
  } catch (error) {
    next(error);
  }
};

exports.updateDesignation = async (req, res, next) => {
  try {
    const designation = await designationService.updateDesignation(req.params.id, req.body, req.user);
    res.status(200).json({
      success: true,
      message: 'Designation updated successfully',
      data: designation,
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteDesignation = async (req, res, next) => {
  try {
    await designationService.deleteDesignation(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Designation deleted successfully',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

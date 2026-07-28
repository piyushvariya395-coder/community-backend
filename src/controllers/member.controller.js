const memberService = require('../services/member.service');

exports.createMember = async (req, res, next) => {
  try {
    const userId = req.user ? req.user.id : 'system';
    const member = await memberService.createMember(req.body, userId);
    res.status(201).json({
      success: true,
      message: 'Member created successfully',
      data: member
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message,
      errors: error.errors || [error.message]
    });
  }
};

exports.getMembers = async (req, res, next) => {
  try {
    const result = await memberService.getMembers(req.query);
    res.status(200).json({
      success: true,
      message: 'Members fetched successfully',
      data: result.members,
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

exports.getMemberById = async (req, res, next) => {
  try {
    const member = await memberService.getMemberById(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Member details fetched successfully',
      data: member
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message,
      errors: error.errors || [error.message]
    });
  }
};

exports.getFamilyMembers = async (req, res, next) => {
  try {
    const familyMembers = await memberService.getFamilyMembers(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Family members fetched successfully',
      data: familyMembers
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message,
      errors: error.errors || [error.message]
    });
  }
};

exports.updateMember = async (req, res, next) => {
  try {
    const userId = req.user ? req.user.id : 'system';
    const member = await memberService.updateMember(req.params.id, req.body, userId);
    res.status(200).json({
      success: true,
      message: 'Member updated successfully',
      data: member
    });
  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message,
      errors: error.errors || [error.message]
    });
  }
};

exports.deleteMember = async (req, res, next) => {
  try {
    await memberService.deleteMember(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Member deleted successfully',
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

exports.getFieldSuggestions = async (req, res, next) => {
  try {
    const suggestions = await memberService.getFieldSuggestions(req.params.fieldId);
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

exports.getStandardFieldSuggestions = async (req, res, next) => {
  try {
    const suggestions = await memberService.getStandardFieldSuggestions(req.params.fieldName);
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

exports.generateImportTemplate = async (req, res, next) => {
  try {
    await memberService.generateImportTemplate(res);
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message,
      errors: [error.message]
    });
  }
};

exports.importMembers = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded', errors: ['No file uploaded'] });
    }
    const userId = req.user ? req.user.id : 'system_import';
    await memberService.importMembers(req.file.buffer, userId, res);
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message,
      errors: [error.message]
    });
  }
};

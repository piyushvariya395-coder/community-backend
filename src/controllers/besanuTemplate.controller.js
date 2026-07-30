const besanuTemplateService = require('../services/besanuTemplate.service');

exports.createTemplate = async (req, res, next) => {
  try {
    const template = await besanuTemplateService.createTemplate(req.body, req.user);
    res.status(201).json({
      success: true,
      message: 'Template created successfully',
      data: template
    });
  } catch (error) {
    next(error);
  }
};

exports.getTemplates = async (req, res, next) => {
  try {
    const result = await besanuTemplateService.getTemplates(req.query);
    res.status(200).json({
      success: true,
      message: 'Templates fetched successfully',
      ...result
    });
  } catch (error) {
    next(error);
  }
};

exports.getTemplateById = async (req, res, next) => {
  try {
    const template = await besanuTemplateService.getTemplateById(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Template fetched successfully',
      data: template
    });
  } catch (error) {
    next(error);
  }
};

exports.updateTemplate = async (req, res, next) => {
  try {
    const template = await besanuTemplateService.updateTemplate(req.params.id, req.body, req.user);
    res.status(200).json({
      success: true,
      message: 'Template updated successfully',
      data: template
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteTemplate = async (req, res, next) => {
  try {
    await besanuTemplateService.deleteTemplate(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Template deleted successfully',
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

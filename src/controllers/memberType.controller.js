const memberTypeService = require('../services/memberType.service');

exports.createType = async (req, res) => {
  try {
    const type = await memberTypeService.createType(req.body, req.user);
    res.status(201).json({
      success: true,
      message: 'Member Type created successfully',
      data: type,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, errors: [error.message] });
  }
};

exports.getTypes = async (req, res) => {
  try {
    const result = await memberTypeService.getTypes(req.query);
    res.status(200).json({
      success: true,
      message: 'Member Types fetched successfully',
      ...result,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message, errors: [error.message] });
  }
};

exports.getTypeById = async (req, res) => {
  try {
    const type = await memberTypeService.getTypeById(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Member Type fetched successfully',
      data: type,
    });
  } catch (error) {
    res.status(404).json({ success: false, message: error.message, errors: [error.message] });
  }
};

exports.updateType = async (req, res) => {
  try {
    const type = await memberTypeService.updateType(req.params.id, req.body, req.user);
    res.status(200).json({
      success: true,
      message: 'Member Type updated successfully',
      data: type,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, errors: [error.message] });
  }
};

exports.deleteType = async (req, res) => {
  try {
    await memberTypeService.deleteType(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Member Type deleted successfully',
      data: {},
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, errors: [error.message] });
  }
};

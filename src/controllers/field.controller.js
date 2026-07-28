const fieldService = require('../services/field.service');

exports.createField = async (req, res) => {
  try {
    const field = await fieldService.createField(req.body, req.user);
    res.status(201).json({
      success: true,
      message: 'Field created successfully',
      data: field
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, errors: [error.message] });
  }
};

exports.getFields = async (req, res) => {
  try {
    const result = await fieldService.getFields(req.query);
    res.status(200).json({
      success: true,
      message: 'Fields fetched successfully',
      ...result
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message, errors: [error.message] });
  }
};

exports.updateField = async (req, res) => {
  try {
    const field = await fieldService.updateField(req.params.id, req.body, req.user);
    res.status(200).json({
      success: true,
      message: 'Field updated successfully',
      data: field
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, errors: [error.message] });
  }
};

exports.deleteField = async (req, res) => {
  try {
    await fieldService.deleteField(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Field deleted successfully',
      data: {}
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, errors: [error.message] });
  }
};

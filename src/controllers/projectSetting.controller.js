const projectSettingService = require('../services/projectSetting.service');

exports.createSetting = async (req, res) => {
  try {
    const setting = await projectSettingService.createSetting(req.body, req.user);
    res.status(201).json({
      success: true,
      message: 'Project setting created successfully',
      data: setting
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, errors: [error.message] });
  }
};

exports.getSettings = async (req, res) => {
  try {
    const result = await projectSettingService.getSettings(req.query);
    res.status(200).json({
      success: true,
      message: 'Project settings fetched successfully',
      ...result
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message, errors: [error.message] });
  }
};

exports.updateSetting = async (req, res) => {
  try {
    const setting = await projectSettingService.updateSetting(req.params.id, req.body, req.user);
    res.status(200).json({
      success: true,
      message: 'Project setting updated successfully',
      data: setting
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, errors: [error.message] });
  }
};

exports.deleteSetting = async (req, res) => {
  try {
    await projectSettingService.deleteSetting(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Project setting deleted successfully',
      data: {}
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, errors: [error.message] });
  }
};

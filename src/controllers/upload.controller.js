const uploadService = require('../services/upload.service');

exports.uploadFile = async (req, res) => {
  try {
    const result = uploadService.processUpload(req.file, req.files, req.params.entity);
    
    return res.status(200).json({
      success: true,
      message: req.file ? 'File uploaded successfully' : 'Files uploaded successfully',
      data: result
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, errors: [error.message] });
  }
};

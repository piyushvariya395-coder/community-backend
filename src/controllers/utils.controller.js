const utilsService = require('../services/utils.service');

exports.extractArea = async (req, res) => {
  try {
    const { address, city } = req.body;
    const area = await utilsService.extractArea(address, city);
    
    res.status(200).json({
      success: true,
      area: area
    });
  } catch (error) {
    console.error('Error extracting area via Grok:', error.message);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to extract area', 
      errors: [error.message] 
    });
  }
};

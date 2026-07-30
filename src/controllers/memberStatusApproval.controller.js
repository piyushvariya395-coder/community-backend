const memberStatusApprovalService = require('../services/memberStatusApproval.service');

exports.createStatusApproval = async (req, res) => {
  try {
    const record = await memberStatusApprovalService.createStatusApproval(req.body, req.user);
    res.status(201).json({
      success: true,
      message: 'Member status approval request created successfully',
      data: record,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
      errors: [error.message],
    });
  }
};

exports.getStatusApprovals = async (req, res) => {
  try {
    const result = await memberStatusApprovalService.getStatusApprovals(req.query);
    res.status(200).json({
      success: true,
      message: 'Member status approval records fetched successfully',
      ...result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
      errors: [error.message],
    });
  }
};

exports.getStatusApprovalById = async (req, res) => {
  try {
    const record = await memberStatusApprovalService.getStatusApprovalById(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Member status approval record fetched successfully',
      data: record,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
      errors: [error.message],
    });
  }
};

exports.updateStatusApproval = async (req, res) => {
  try {
    const record = await memberStatusApprovalService.updateStatusApproval(req.params.id, req.body, req.user);
    res.status(200).json({
      success: true,
      message: 'Member status approval record updated successfully',
      data: record,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
      errors: [error.message],
    });
  }
};

exports.deleteStatusApproval = async (req, res) => {
  try {
    await memberStatusApprovalService.deleteStatusApproval(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Member status approval record deleted successfully',
      data: {},
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
      errors: [error.message],
    });
  }
};

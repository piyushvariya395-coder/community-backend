const memberStatusApprovalRepository = require('../repositories/memberStatusApproval.repository');
const { validateMemberStatusApproval, validateUpdateMemberStatusApproval } = require('../validators/memberStatusApproval.validator');
const { Op } = require('sequelize');

class MemberStatusApprovalService {
  async createStatusApproval(data, user) {
    const validationResult = validateMemberStatusApproval(data);
    if (!validationResult.success) {
      throw new Error(`Validation failed: ${validationResult.error.errors.map(e => e.message).join(', ')}`);
    }

    const validatedData = validationResult.data;
    const requestReasonValue = validatedData.requestReason || validatedData.reason || null;

    const payload = {
      ...validatedData,
      requestReason: requestReasonValue,
      reason: requestReasonValue,
      createdBy: user ? (user.id || user.email) : 'system',
    };

    return await memberStatusApprovalRepository.create(payload);
  }

  async getStatusApprovals(query) {
    const { page = 1, limit = 25, search = '' } = query;
    const offset = (page - 1) * limit;

    const whereClause = search
      ? {
          [Op.or]: [
            { memberName: { [Op.like]: `%${search}%` } },
            { requestStatus: { [Op.like]: `%${search}%` } },
            { requestReason: { [Op.like]: `%${search}%` } },
            { reason: { [Op.like]: `%${search}%` } },
            { requestedBy: { [Op.like]: `%${search}%` } },
            { approvalStatus: { [Op.like]: `%${search}%` } },
            { approvalReason: { [Op.like]: `%${search}%` } },
          ],
        }
      : {};

    const { rows, count } = await memberStatusApprovalRepository.findAndCountAll({
      where: whereClause,
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    return {
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit),
      },
    };
  }

  async getStatusApprovalById(id) {
    const record = await memberStatusApprovalRepository.findById(id);
    if (!record) throw new Error('Member status approval record not found');
    return record;
  }

  async updateStatusApproval(id, data, user) {
    const validationResult = validateUpdateMemberStatusApproval(data);
    if (!validationResult.success) {
      throw new Error(`Validation failed: ${validationResult.error.errors.map(e => e.message).join(', ')}`);
    }

    const validatedData = validationResult.data;
    const requestReasonValue = validatedData.requestReason !== undefined ? validatedData.requestReason : (validatedData.reason !== undefined ? validatedData.reason : undefined);

    const payload = {
      ...validatedData,
      ...(requestReasonValue !== undefined && { requestReason: requestReasonValue, reason: requestReasonValue }),
      updatedBy: user ? (user.id || user.email) : 'system',
    };

    const updated = await memberStatusApprovalRepository.update(id, payload);
    if (!updated) throw new Error('Member status approval record not found');
    return updated;
  }

  async deleteStatusApproval(id) {
    const isDeleted = await memberStatusApprovalRepository.delete(id);
    if (!isDeleted) throw new Error('Member status approval record not found');
    return isDeleted;
  }
}

module.exports = new MemberStatusApprovalService();

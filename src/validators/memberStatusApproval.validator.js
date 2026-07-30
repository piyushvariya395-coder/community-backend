const { z } = require('zod');

const memberStatusApprovalSchema = z.object({
  memberId: z.string().uuid('Invalid Member ID format').optional().nullable(),
  memberName: z.string().min(1, 'Member Name is required'),
  requestStatus: z.string().min(1, 'Request Status is required'),
  requestReason: z.string().optional().nullable(),
  reason: z.string().optional().nullable(),
  requestedBy: z.string().min(1, 'Requested By is required').optional().default('App Admin'),
  approvalStatus: z.string().optional().default('Pending'),
  approvalReason: z.string().optional().nullable(),
});

const updateMemberStatusApprovalSchema = memberStatusApprovalSchema.partial();

const validateMemberStatusApproval = (data) => {
  return memberStatusApprovalSchema.safeParse(data);
};

const validateUpdateMemberStatusApproval = (data) => {
  return updateMemberStatusApprovalSchema.safeParse(data);
};

module.exports = {
  validateMemberStatusApproval,
  validateUpdateMemberStatusApproval,
};


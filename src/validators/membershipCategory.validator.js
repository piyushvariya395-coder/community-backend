const { z } = require('zod');

const membershipCategorySchema = z.object({
  title: z.string().min(1, 'Title is required'),
  level: z.enum(['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L10'], {
    errorMap: () => ({ message: 'Invalid level selected' }),
  }),
  tenure: z.number().int().min(0, 'Tenure must be 0 or a positive number (months)'),
});

const validateMembershipCategory = (data) => {
  return membershipCategorySchema.safeParse(data);
};

module.exports = {
  validateMembershipCategory,
};

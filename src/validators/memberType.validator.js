const { z } = require('zod');

const memberTypeSchema = z.object({
  title: z.string().min(1, 'Title is required'),
});

const validateMemberType = (data) => {
  return memberTypeSchema.safeParse(data);
};

module.exports = {
  validateMemberType,
};

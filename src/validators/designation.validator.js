const { z } = require('zod');

const designationCreateSchema = z.object({
  name: z.string().min(1, 'Designation Name is required'),
  type: z.string().min(1, 'Designation Type is required'),
  level: z.string().min(1, 'Designation Level is required'),
  roleId: z.coerce.number().int().min(1, 'Role is required'),
  status: z.enum(['Active', 'Inactive']).optional().default('Active'),
});

const designationUpdateSchema = z.object({
  name: z.string().min(1, 'Designation Name is required').optional(),
  type: z.string().min(1, 'Designation Type is required').optional(),
  level: z.string().min(1, 'Designation Level is required').optional(),
  roleId: z.coerce.number().int().min(1, 'Role is required').optional(),
  status: z.enum(['Active', 'Inactive']).optional(),
});

const validateCreateDesignation = (data) => {
  return designationCreateSchema.safeParse(data);
};

const validateUpdateDesignation = (data) => {
  return designationUpdateSchema.safeParse(data);
};

module.exports = {
  validateCreateDesignation,
  validateUpdateDesignation,
};

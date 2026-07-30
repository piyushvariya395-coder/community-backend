const { z } = require('zod');

const userCreateSchema = z.object({
  userName: z.string().min(1, 'User Name is required'),
  address: z.string().min(1, 'Address is required'),
  password: z.string().min(1, 'Password is required'),
  mobile: z.string().min(1, 'Mobile is required'),
  alternativeMobile: z.string().optional().nullable(),
  email: z.string().email('Invalid email address'),
  roleId: z.coerce.number().int('Invalid role'),
  image: z.string().optional().nullable(),
  status: z.enum(['Active', 'Inactive']).optional().default('Active'),
});

const userUpdateSchema = z.object({
  userName: z.string().min(1, 'User Name is required').optional(),
  address: z.string().min(1, 'Address is required').optional(),
  password: z.string().optional(),
  mobile: z.string().min(1, 'Mobile is required').optional(),
  alternativeMobile: z.string().optional().nullable(),
  email: z.string().email('Invalid email address').optional(),
  roleId: z.coerce.number().int('Invalid role').optional(),
  image: z.string().optional().nullable(),
  status: z.enum(['Active', 'Inactive']).optional(),
});

const validateCreateUser = (data) => {
  return userCreateSchema.safeParse(data);
};

const validateUpdateUser = (data) => {
  return userUpdateSchema.safeParse(data);
};

module.exports = {
  validateCreateUser,
  validateUpdateUser,
};

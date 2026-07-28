const { z } = require('zod');

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

const validateLogin = (data) => {
  return loginSchema.safeParse(data);
};

module.exports = {
  validateLogin,
};

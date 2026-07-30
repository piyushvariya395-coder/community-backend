const { z } = require('zod');

const bookSchema = z.object({
  bookType: z.string().min(1, 'Book Type is required'),
  status: z.enum(['Active', 'Inactive']).optional()
});

const validateBook = (data) => {
  return bookSchema.safeParse(data);
};

module.exports = {
  validateBook
};

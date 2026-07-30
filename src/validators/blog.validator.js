const { z } = require('zod');

const blogSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  shortDescription: z.string().min(1, 'Short Description is required'),
  bannerImage: z.string().optional().nullable(),
  slug: z.string().optional().nullable(),
  isActive: z.boolean().optional().default(true),
});

const validateBlog = (data) => {
  return blogSchema.safeParse(data);
};

module.exports = {
  validateBlog,
};

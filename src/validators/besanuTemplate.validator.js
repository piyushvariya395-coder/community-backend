const { z } = require('zod');

const besanuTemplateSchema = z.object({
  templateName: z.string().min(1, 'Template Name is required'),
  backgroundImage: z.string().optional().nullable(),
  status: z.enum(['Active', 'Inactive']).optional()
});

const validateBesanuTemplate = (data) => {
  return besanuTemplateSchema.safeParse(data);
};

module.exports = {
  validateBesanuTemplate
};

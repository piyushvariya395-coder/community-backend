const { z } = require('zod');

const fieldSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  label: z.string().min(1, 'Label is required'),
  type: z.enum(['dropdown', 'radio', 'checkbox', 'text', 'textarea', 'richtext', 'email', 'number', 'mobile', 'multiselect', 'tagging', 'date', 'camera', 'radiobutton', 'file', 'datetime']),
  entityType: z.enum(['Member', 'Business', 'FamilyMember']).optional(),
  description: z.string().optional().nullable(),
  options: z.array(z.object({
    label: z.string().min(1, 'Option label is required'),
    value: z.string().min(1, 'Option value is required')
  })).optional()
});

const validateField = (data) => {
  return fieldSchema.safeParse(data);
};

module.exports = {
  validateField
};

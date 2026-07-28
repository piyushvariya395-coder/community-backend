const { z } = require('zod');

const projectSettingSchema = z.object({
  fieldId: z.string().uuid('Invalid field ID'),
  isCompulsory: z.boolean().optional(),
  isEditable: z.boolean().optional(),
  isSuggestionNeeded: z.boolean().optional(),
  isFilterable: z.boolean().optional(),
  sectionName: z.string().optional(),
  displayOrder: z.number().int().optional(),
  entityType: z.string().optional()
});

const validateProjectSetting = (data) => {
  return projectSettingSchema.safeParse(data);
};

module.exports = {
  validateProjectSetting
};

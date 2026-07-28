const { z } = require('zod');

const customFieldSchema = z.object({
  fieldId: z.string().uuid('Invalid field ID'),
  value: z.any()
});

const businessSchema = z.object({
  memberId: z.string().uuid('Invalid member ID'),
  type: z.string().optional().default('Business'),
  businessName: z.string().min(1, 'Business name is required'),
  businessCategory: z.string().optional().nullable(),
  lineOfBusiness: z.string().optional().nullable(),
  contactPersonName: z.string().optional().nullable(),
  businessDesignation: z.string().optional().nullable(),
  businessEmail: z.string().email('Invalid business email').optional().nullable().or(z.literal('')),
  businessAddress: z.string().optional().nullable(),
  area: z.string().optional().nullable(),
  city: z.string().optional().nullable(),
  village: z.string().optional().nullable(),
  uploadVisitingBanners: z.any().optional().nullable(),
  businessLogo: z.string().optional().nullable(),
  businessCard: z.any().optional().nullable(),
  customFields: z.array(customFieldSchema).optional()
});

const getBusinessesQuerySchema = z.object({
  search: z.string().optional(),
  page: z.preprocess((val) => val ? parseInt(val, 10) : 1, z.number().int().min(1)).optional(),
  limit: z.preprocess((val) => val ? parseInt(val, 10) : 25, z.number().int().min(1)).optional(),
  type: z.string().optional(),
  businessCategory: z.string().optional(),
  lineOfBusiness: z.string().optional(),
  businessEmail: z.string().optional(),
  city: z.string().optional(),
  village: z.string().optional(),
  area: z.string().optional()
}).catchall(z.any());

const validateBusiness = (data) => {
  return businessSchema.safeParse(data);
};

const validateGetBusinessesQuery = (data) => {
  return getBusinessesQuerySchema.safeParse(data);
};

module.exports = {
  validateBusiness,
  validateGetBusinessesQuery
};

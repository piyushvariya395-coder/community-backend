const { z } = require('zod');

const customFieldSchema = z.object({
  fieldId: z.string().uuid('Invalid field ID'),
  value: z.any()
});

const memberSchema = z.object({
  firstName: z.string().min(1, 'First Name is required'),
  middleName: z.string().optional().nullable(),
  lastName: z.string().min(1, 'Last Name is required'),
  mobile: z.string().min(1, 'Mobile number is required'),
  email: z.string().email('Invalid email address').optional().nullable().or(z.literal('')),
  dob: z.string().optional().nullable().or(z.literal('')),
  address: z.string().optional().nullable(),
  area: z.string().optional().nullable(),
  city: z.string().optional().nullable(),
  village: z.string().optional().nullable(),
  gender: z.enum(['Male', 'Female', 'Other'], {
    errorMap: () => ({ message: 'Gender must be Male, Female, or Other' })
  }),
  latitude: z.union([z.number(), z.string(), z.null()]).optional(),
  longitude: z.union([z.number(), z.string(), z.null()]).optional(),
  profileImage: z.string().optional().nullable(),
  membershipCategoryId: z.string().uuid('Invalid Membership Category ID').optional().nullable().or(z.literal('')),
  memberTypeId: z.string().uuid('Invalid Member Type ID').optional().nullable().or(z.literal('')),
  enrollmentDate: z.string().optional().nullable(),
  familyHeadId: z.string().uuid('Invalid Family Head ID').optional().nullable().or(z.literal('')),
  familyRelation: z.string().optional().nullable(),
  amount: z.union([z.number(), z.string(), z.null()]).optional().transform((val) => val ? parseFloat(String(val)) : 0),
  paymentMode: z.enum(['Cash', 'Cheque', 'Online', 'Bank Transfer'], {
    errorMap: () => ({ message: 'Invalid payment mode' })
  }).optional().nullable(),
  transactionId: z.string().optional().nullable(),
  paymentDate: z.string().optional().nullable(),
  customFields: z.array(customFieldSchema).optional()
});

const getMembersQuerySchema = z.object({
  search: z.string().optional(),
  page: z.preprocess((val) => val ? parseInt(val, 10) : 1, z.number().int().min(1)).optional(),
  limit: z.preprocess((val) => val ? parseInt(val, 10) : 25, z.number().int().min(1)).optional(),
  gender: z.enum(['Male', 'Female', 'Other']).optional(),
  city: z.string().optional(),
  area: z.string().optional(),
  village: z.string().optional(),
  age: z.preprocess((val) => val ? parseInt(val, 10) : undefined, z.number().int().min(0)).optional()
}).catchall(z.any()); // to allow custom field filters

const validateMember = (data) => {
  return memberSchema.safeParse(data);
};

const validateGetMembersQuery = (data) => {
  return getMembersQuerySchema.safeParse(data);
};

module.exports = {
  validateMember,
  validateGetMembersQuery
};

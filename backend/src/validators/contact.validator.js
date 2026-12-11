import { z } from 'zod'

export const CONTACT_TYPES = ['quote', 'call']
export const CONTACT_STATUSES = ['new', 'contacted', 'qualified', 'archived']

const name = z
  .string({ required_error: 'Name is required' })
  .trim()
  .min(2, 'Name must be at least 2 characters')
  .max(120, 'Name must be at most 120 characters')

const email = z
  .string({ required_error: 'Email is required' })
  .trim()
  .email('Enter a valid email address')
  .max(254, 'Email must be at most 254 characters')
  .transform((value) => value.toLowerCase())

const optionalString = (max, message) =>
  z.preprocess((value) => {
    if (value === undefined || value === null) return undefined
    if (typeof value === 'string' && value.trim() === '') return undefined
    return value
  }, z.string().trim().max(max, message).optional())

const quoteSchema = z.object({
  type: z.literal('quote'),
  name,
  email,
  company: optionalString(160, 'Company must be at most 160 characters'),
  need: optionalString(120, 'Service interest must be at most 120 characters'),
  brief: z
    .string({ required_error: 'Project brief is required' })
    .trim()
    .min(10, 'Project brief must be at least 10 characters')
    .max(5000, 'Project brief must be at most 5000 characters'),
})

const callSchema = z.object({
  type: z.literal('call'),
  name,
  email,
  slot: z
    .string({ required_error: 'Call slot is required' })
    .trim()
    .min(3, 'Call slot is required')
    .max(80, 'Call slot must be at most 80 characters'),
})

export const createContactSchema = z.discriminatedUnion('type', [quoteSchema, callSchema], {
  errorMap: () => ({ message: 'type must be either "quote" or "call"' }),
})

export const updateContactStatusSchema = z.object({
  status: z.enum(CONTACT_STATUSES, {
    errorMap: () => ({ message: `status must be one of: ${CONTACT_STATUSES.join(', ')}` }),
  }),
})

export const listContactsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  type: z.enum(CONTACT_TYPES).optional(),
  status: z.enum(CONTACT_STATUSES).optional(),
  search: optionalString(120, 'Search must be at most 120 characters'),
})

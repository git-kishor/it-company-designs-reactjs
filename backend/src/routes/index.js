import { Router } from 'express'
import { checkDatabaseConnection } from '../config/database.js'
import { requireAdmin } from '../middleware/admin-auth.js'
import { asyncHandler } from '../utils/async-handler.js'
import {
  createContact,
  getContact,
  listContacts,
  updateContactStatus,
} from '../controllers/contact.controller.js'
import {
  createContactSchema,
  listContactsQuerySchema,
  updateContactStatusSchema,
} from '../validators/contact.validator.js'
import { validateBody, validateQuery } from '../middleware/validate.js'
import { contactSubmissionLimiter } from '../middleware/rate-limit.js'

const router = Router()

router.get('/health', async (req, res) => {
  try {
    await checkDatabaseConnection()
    res.json({
      status: 'ok',
      database: 'up',
      uptimeSeconds: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Health check failed:', error.message)
    res.status(503).json({
      status: 'degraded',
      database: 'down',
      timestamp: new Date().toISOString(),
    })
  }
})

// Public: used by both website contact forms.
router.post(
  '/contacts',
  contactSubmissionLimiter,
  validateBody(createContactSchema),
  asyncHandler(createContact),
)

// Admin: protected by the x-api-key header (ADMIN_API_KEY).
router.get(
  '/contacts',
  requireAdmin,
  validateQuery(listContactsQuerySchema),
  asyncHandler(listContacts),
)

router.get('/contacts/:id', requireAdmin, asyncHandler(getContact))

router.patch(
  '/contacts/:id/status',
  requireAdmin,
  validateBody(updateContactStatusSchema),
  asyncHandler(updateContactStatus),
)

export default router

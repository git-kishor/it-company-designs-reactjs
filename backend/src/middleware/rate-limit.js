import rateLimit from 'express-rate-limit'
import { env } from '../config/env.js'

export const contactSubmissionLimiter = rateLimit({
  windowMs: env.rateLimit.windowMs,
  limit: env.rateLimit.max,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
      success: false,
      error: {
        message: 'Too many contact submissions from this address. Please try again later.',
      },
    })
  },
})

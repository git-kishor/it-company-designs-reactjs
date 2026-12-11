import { HttpError } from '../utils/http-error.js'

function formatIssues(issues) {
  return issues.map((issue) => ({
    field: issue.path.join('.') || 'body',
    message: issue.message,
  }))
}

export function validateBody(schema) {
  return function validateBodyMiddleware(req, res, next) {
    const result = schema.safeParse(req.body)
    if (!result.success) {
      return next(new HttpError(400, 'Validation failed', formatIssues(result.error.issues)))
    }
    req.validatedBody = result.data
    return next()
  }
}

export function validateQuery(schema) {
  return function validateQueryMiddleware(req, res, next) {
    const result = schema.safeParse(req.query)
    if (!result.success) {
      return next(new HttpError(400, 'Invalid query parameters', formatIssues(result.error.issues)))
    }
    req.validatedQuery = result.data
    return next()
  }
}

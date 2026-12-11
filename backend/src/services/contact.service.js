import { pool } from '../config/database.js'
import { HttpError } from '../utils/http-error.js'

const SELECT_COLUMNS = `
  id, type, full_name, email, company, service_interest, project_brief, call_slot,
  status, source, created_at, updated_at
`

function mapRow(row) {
  return {
    id: Number(row.id),
    type: row.type,
    name: row.full_name,
    email: row.email,
    company: row.company,
    need: row.service_interest,
    brief: row.project_brief,
    slot: row.call_slot,
    status: row.status,
    source: row.source,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

export async function createContact(payload) {
  const isQuote = payload.type === 'quote'

  const [result] = await pool.execute(
    `INSERT INTO contact_submissions
      (type, full_name, email, company, service_interest, project_brief, call_slot)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      payload.type,
      payload.name,
      payload.email,
      isQuote ? payload.company ?? null : null,
      isQuote ? payload.need ?? null : null,
      isQuote ? payload.brief : null,
      isQuote ? null : payload.slot,
    ],
  )

  const contact = await getContactById(result.insertId)
  if (!contact) throw new HttpError(500, 'Contact submission was saved but could not be read back')
  return contact
}

export async function getContactById(id) {
  const [rows] = await pool.execute(
    `SELECT ${SELECT_COLUMNS} FROM contact_submissions WHERE id = ? LIMIT 1`,
    [id],
  )
  return rows.length > 0 ? mapRow(rows[0]) : null
}

export async function listContacts({ page, limit, type, status, search }) {
  const conditions = []
  const params = []

  if (type) {
    conditions.push('type = ?')
    params.push(type)
  }
  if (status) {
    conditions.push('status = ?')
    params.push(status)
  }
  if (search) {
    conditions.push('(full_name LIKE ? OR email LIKE ? OR company LIKE ?)')
    const term = `%${search}%`
    params.push(term, term, term)
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''
  const offset = (page - 1) * limit

  const [countRows] = await pool.execute(
    `SELECT COUNT(*) AS total FROM contact_submissions ${where}`,
    params,
  )
  const total = Number(countRows[0].total)

  const [rows] = await pool.query(
    `SELECT ${SELECT_COLUMNS}
     FROM contact_submissions
     ${where}
     ORDER BY created_at DESC, id DESC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset],
  )

  return {
    items: rows.map(mapRow),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 0,
    },
  }
}

export async function updateContactStatus(id, status) {
  const [result] = await pool.execute(
    'UPDATE contact_submissions SET status = ? WHERE id = ?',
    [status, id],
  )

  if (result.affectedRows === 0) return null
  return getContactById(id)
}

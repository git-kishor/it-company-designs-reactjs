import {
  createContact as createContactRecord,
  getContactById,
  listContacts as listContactRecords,
  updateContactStatus as updateContactStatusRecord,
} from '../services/contact.service.js'
import { HttpError } from '../utils/http-error.js'

function parseContactId(rawId) {
  const id = Number(rawId)
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new HttpError(400, 'Contact id must be a positive integer')
  }
  return id
}

export async function createContact(req, res) {
  const contact = await createContactRecord(req.validatedBody)

  res.status(201).json({
    success: true,
    data: {
      id: contact.id,
      type: contact.type,
      status: contact.status,
      createdAt: contact.createdAt,
    },
  })
}

export async function listContacts(req, res) {
  const result = await listContactRecords(req.validatedQuery)

  res.json({
    success: true,
    data: result.items,
    pagination: result.pagination,
  })
}

export async function getContact(req, res) {
  const contact = await getContactById(parseContactId(req.params.id))
  if (!contact) throw new HttpError(404, 'Contact submission not found')

  res.json({ success: true, data: contact })
}

export async function updateContactStatus(req, res) {
  const contact = await updateContactStatusRecord(
    parseContactId(req.params.id),
    req.validatedBody.status,
  )
  if (!contact) throw new HttpError(404, 'Contact submission not found')

  res.json({ success: true, data: contact })
}

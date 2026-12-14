import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Icon, SectionLabel } from '../../components/ui.jsx'
import { getContact, updateContactStatus } from '../../lib/adminApi.js'

const STATUS_OPTIONS = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'qualified', label: 'Qualified' },
  { value: 'archived', label: 'Archived' },
]

const STATUS_STYLES = {
  new: 'bg-light-secondary-container/50 text-light-on-secondary-container border-light-secondary/30',
  contacted: 'bg-blue-50 text-blue-800 border-blue-200',
  qualified: 'bg-green-50 text-green-800 border-green-200',
  archived: 'bg-light-surface-container-high text-light-on-surface-variant border-light-outline-variant',
}

function formatDate(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

function Field({ label, value, multiline = false }) {
  const display = value === null || value === undefined || value === '' ? '—' : value
  return (
    <div className="flex flex-col gap-1">
      <dt className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-[0.04em]">{label}</dt>
      <dd className={`font-body text-body-md text-light-on-surface ${multiline ? 'whitespace-pre-wrap leading-relaxed' : 'break-words'}`}>
        {display}
      </dd>
    </div>
  )
}

export default function AdminContactDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [contact, setContact] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [statusSaving, setStatusSaving] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    setStatusMessage('')

    getContact(id)
      .then((result) => {
        if (!active) return
        setContact(result.data)
      })
      .catch((err) => {
        if (!active) return
        setError(err.message || 'Failed to load submission.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [id])

  async function handleStatusChange(event) {
    const nextStatus = event.target.value
    if (!contact || nextStatus === contact.status) return

    setStatusSaving(true)
    setStatusMessage('')
    try {
      const result = await updateContactStatus(contact.id, nextStatus)
      setContact(result.data)
      setStatusMessage('Status updated.')
    } catch (err) {
      setStatusMessage(err.message || 'Could not update status.')
    } finally {
      setStatusSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="bg-light-surface border-[1.5px] border-light-outline-variant rounded-sm shadow-tactile p-8 text-center font-body text-body-md text-light-on-surface-variant">
        Loading submission…
      </div>
    )
  }

  if (error || !contact) {
    return (
      <div className="flex flex-col gap-4">
        <button
          type="button"
          onClick={() => navigate('/admin/contacts')}
          className="inline-flex items-center gap-2 self-start font-body text-label-md text-light-primary hover:underline"
        >
          <Icon name="arrow_back" size="text-[18px]" />
          Back to submissions
        </button>
        <div role="alert" className="bg-light-surface border-[1.5px] border-light-error/30 rounded-sm p-6 flex items-start gap-3">
          <Icon name="error" size="text-[22px]" className="text-light-error shrink-0" />
          <div>
            <p className="font-body text-body-md text-light-on-surface">{error || 'Submission not found.'}</p>
            <Link to="/admin/contacts" className="font-body text-label-md text-light-primary underline mt-2 inline-block">
              Go to submissions list
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const isQuote = contact.type === 'quote'

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <button
            type="button"
            onClick={() => navigate('/admin/contacts')}
            className="inline-flex items-center gap-2 font-body text-label-md text-light-primary hover:underline mb-3"
          >
            <Icon name="arrow_back" size="text-[18px]" />
            Back to submissions
          </button>
          <SectionLabel>Contact Form Details</SectionLabel>
          <div className="flex flex-wrap items-center gap-3 mt-2">
            <h1 className="font-display text-display-sm text-light-on-surface">
              {isQuote ? 'Project Quote Request' : 'Discovery Call Booking'}
            </h1>
            <span className={`inline-flex items-center rounded-sm border px-2.5 py-1 font-label text-label-sm capitalize ${STATUS_STYLES[contact.status] || STATUS_STYLES.new}`}>
              {contact.status}
            </span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
            Submission #{contact.id} • Received {formatDate(contact.createdAt)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-light-surface border-[1.5px] border-light-outline-variant rounded-sm shadow-tactile p-6 sm:p-8">
          <h2 className="font-label text-label-md text-light-on-surface mb-5 pb-4 border-b border-light-outline-variant">
            {isQuote ? 'Quote details' : 'Call booking details'}
          </h2>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
            <Field label="Full name" value={contact.name} />
            <Field label="Email" value={contact.email} />
            <Field label="Submission type" value={isQuote ? 'Project Quote' : 'Discovery Call'} />
            <Field label="Source" value={contact.source} />

            {isQuote ? (
              <>
                <Field label="Company" value={contact.company} />
                <Field label="Service interest" value={contact.need} />
                <div className="sm:col-span-2">
                  <Field label="Project brief" value={contact.brief} multiline />
                </div>
              </>
            ) : (
              <div className="sm:col-span-2">
                <Field label="Preferred slot" value={contact.slot} />
              </div>
            )}
          </dl>
        </div>

        <div className="flex flex-col gap-6">
          <div className="bg-light-surface border-[1.5px] border-light-outline-variant rounded-sm shadow-tactile p-6">
            <h2 className="font-label text-label-md text-light-on-surface mb-4">Update status</h2>
            <label className="flex flex-col gap-1.5">
              <span className="font-body text-body-sm text-light-on-surface-variant">Lead status</span>
              <select
                value={contact.status}
                onChange={handleStatusChange}
                disabled={statusSaving}
                className="field"
              >
                {STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            {statusSaving && <p className="mt-3 font-body text-body-sm text-light-on-surface-variant">Saving…</p>}
            {statusMessage && (
              <p className={`mt-3 font-body text-body-sm ${statusMessage === 'Status updated.' ? 'text-success' : 'text-light-error'}`}>
                {statusMessage}
              </p>
            )}
          </div>

          <div className="bg-light-surface border-[1.5px] border-light-outline-variant rounded-sm shadow-tactile p-6">
            <h2 className="font-label text-label-md text-light-on-surface mb-4">Record info</h2>
            <dl className="flex flex-col gap-4">
              <Field label="Submission ID" value={String(contact.id)} />
              <Field label="Created at" value={formatDate(contact.createdAt)} />
              <Field label="Updated at" value={formatDate(contact.updatedAt)} />
            </dl>
          </div>

          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-5">
            <p className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-[0.04em] mb-2">Quick action</p>
            <a
              href={`mailto:${contact.email}?subject=${encodeURIComponent(isQuote ? 'Re: Your project quote request - Code Ka Kida' : 'Re: Your discovery call booking - Code Ka Kida')}`}
              className="inline-flex items-center gap-2 font-body text-label-md text-light-primary hover:underline"
            >
              <Icon name="mail" size="text-[18px]" />
              Reply by email
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Icon, SectionLabel } from '../../components/ui.jsx'
import { listContacts } from '../../lib/adminApi.js'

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
  })
}

function typeLabel(type) {
  return type === 'quote' ? 'Project Quote' : 'Discovery Call'
}

export default function AdminContacts() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [data, setData] = useState({ items: [], pagination: { page: 1, limit: 20, total: 0, totalPages: 0 } })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const page = Number(searchParams.get('page') || '1')
  const type = searchParams.get('type') || ''
  const status = searchParams.get('status') || ''
  const search = searchParams.get('search') || ''
  const [searchInput, setSearchInput] = useState(search)

  useEffect(() => {
    setSearchInput(search)
  }, [search])

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')

    listContacts({ page, limit: 20, type: type || undefined, status: status || undefined, search: search || undefined })
      .then((result) => {
        if (!active) return
        setData({
          items: Array.isArray(result?.data) ? result.data : [],
          pagination: {
            page: result?.pagination?.page ?? page,
            limit: result?.pagination?.limit ?? 20,
            total: result?.pagination?.total ?? 0,
            totalPages: result?.pagination?.totalPages ?? 0,
          },
        })
      })
      .catch((err) => {
        if (!active) return
        setError(err.message || 'Failed to load submissions.')
        setData((prev) => ({
          items: Array.isArray(prev?.items) ? prev.items : [],
          pagination: prev?.pagination ?? { page: 1, limit: 20, total: 0, totalPages: 0 },
        }))
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [page, type, status, search])

  function updateParams(next) {
    const params = new URLSearchParams(searchParams)
    for (const [key, value] of Object.entries(next)) {
      if (value) params.set(key, value)
      else params.delete(key)
    }
    if (!('page' in next)) params.set('page', '1')
    setSearchParams(params)
  }

  function handleSearchSubmit(event) {
    event.preventDefault()
    updateParams({ search: searchInput.trim(), page: '1' })
  }

  const items = Array.isArray(data?.items) ? data.items : []
  const pagination = data?.pagination ?? { page: 1, limit: 20, total: 0, totalPages: 0 }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <SectionLabel>Contact Form Details</SectionLabel>
          <h1 className="font-display text-display-sm text-light-on-surface mt-2">Submissions</h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-1">
            View and manage quote requests and discovery call bookings.
          </p>
        </div>
        <div className="font-body text-body-sm text-light-on-surface-variant">
          Total: <span className="font-label text-light-on-surface tabular-nums">{pagination.total}</span>
        </div>
      </div>

      <div className="bg-light-surface border-[1.5px] border-light-outline-variant rounded-sm shadow-tactile p-4 sm:p-5">
        <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-[1fr_180px_180px_auto] gap-3 items-end">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-on-surface">Search</span>
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Name, email, or company"
              className="field"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-on-surface">Type</span>
            <select value={type} onChange={(e) => updateParams({ type: e.target.value })} className="field">
              <option value="">All types</option>
              <option value="quote">Project quote</option>
              <option value="call">Discovery call</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-on-surface">Status</span>
            <select value={status} onChange={(e) => updateParams({ status: e.target.value })} className="field">
              <option value="">All statuses</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="qualified">Qualified</option>
              <option value="archived">Archived</option>
            </select>
          </label>

          <div className="flex gap-2">
            <button type="submit" className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-primary text-light-on-primary border border-light-primary font-body text-label-md">
              <Icon name="search" size="text-[18px]" />
              Search
            </button>
            <button
              type="button"
              onClick={() => {
                setSearchInput('')
                setSearchParams({})
              }}
              className="px-4 py-2.5 rounded border-[1.5px] border-light-outline-variant bg-light-surface-container-lowest font-body text-label-md text-light-on-surface"
            >
              Clear
            </button>
          </div>
        </form>
      </div>

      <div className="bg-light-surface border-[1.5px] border-light-outline-variant rounded-sm shadow-tactile overflow-hidden">
        {error && (
          <div role="alert" className="p-4 border-b border-light-outline-variant bg-light-error-container/30 text-light-on-surface flex items-center gap-2">
            <Icon name="error" size="text-[20px]" className="text-light-error" />
            <span className="font-body text-body-sm">{error}</span>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th className="px-4 py-3 font-label text-label-sm text-light-on-surface-variant">Received</th>
                <th className="px-4 py-3 font-label text-label-sm text-light-on-surface-variant">Type</th>
                <th className="px-4 py-3 font-label text-label-sm text-light-on-surface-variant">Name</th>
                <th className="px-4 py-3 font-label text-label-sm text-light-on-surface-variant">Email</th>
                <th className="px-4 py-3 font-label text-label-sm text-light-on-surface-variant">Details</th>
                <th className="px-4 py-3 font-label text-label-sm text-light-on-surface-variant">Status</th>
                <th className="px-4 py-3 font-label text-label-sm text-light-on-surface-variant">Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center font-body text-body-md text-light-on-surface-variant">
                    Loading submissions…
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center">
                    <p className="font-body text-body-md text-light-on-surface">No submissions found.</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-1">New contact form entries will appear here.</p>
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id} className="border-b border-light-outline-variant/70 last:border-b-0 hover:bg-light-surface-container-low/40">
                    <td className="px-4 py-3 font-body text-body-sm text-light-on-surface-variant whitespace-nowrap">{formatDate(item.createdAt)}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center rounded-sm border px-2 py-1 font-label text-[11px] ${item.type === 'quote' ? 'bg-light-surface-container-low text-light-primary border-light-primary/20' : 'bg-light-tertiary-container/30 text-light-tertiary border-light-tertiary/20'}`}>
                        {typeLabel(item.type)}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-body text-body-sm text-light-on-surface">{item.name}</td>
                    <td className="px-4 py-3 font-body text-body-sm text-light-on-surface-variant">{item.email}</td>
                    <td className="px-4 py-3 font-body text-body-sm text-light-on-surface-variant max-w-[280px] truncate">
                      {item.type === 'quote' ? (item.need || item.company || '—') : (item.slot || '—')}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center rounded-sm border px-2 py-1 font-label text-[11px] capitalize ${STATUS_STYLES[item.status] || STATUS_STYLES.new}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        to={`/admin/contacts/${item.id}`}
                        className="inline-flex items-center gap-1.5 font-body text-label-md text-light-primary hover:underline"
                      >
                        View
                        <Icon name="arrow_forward" size="text-[16px]" />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="px-4 py-3 border-t border-light-outline-variant flex items-center justify-between gap-4 bg-light-surface-container-low/30">
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Page <span className="tabular-nums">{pagination.page}</span> of <span className="tabular-nums">{Math.max(pagination.totalPages, 1)}</span>
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={pagination.page <= 1 || loading}
              onClick={() => updateParams({ page: String(pagination.page - 1) })}
              className="px-3 py-2 rounded border-[1.5px] border-light-outline-variant bg-light-surface-container-lowest font-body text-label-sm disabled:opacity-50"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={pagination.page >= pagination.totalPages || loading || pagination.totalPages === 0}
              onClick={() => updateParams({ page: String(pagination.page + 1) })}
              className="px-3 py-2 rounded border-[1.5px] border-light-outline-variant bg-light-surface-container-lowest font-body text-label-sm disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

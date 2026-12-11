import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle.js'
import { submitContact } from '../lib/api.js'
import { Icon, SectionLabel, StatusBadge } from '../components/ui.jsx'

const tabs = [
  { id: 'quote', label: 'Request a Project Quote' },
  { id: 'call', label: 'Book a Discovery Call' },
]

const slots = [
  { value: 'Tomorrow, 11:00 AM IST', day: 'Tomorrow', time: '11:00 AM IST', defaultChecked: true },
  { value: 'Thu, 3:30 PM IST', day: 'Thursday', time: '3:30 PM IST' },
  { value: 'Fri, 10:30 AM IST', day: 'Friday', time: '10:30 AM IST' },
]

const successMessages = {
  quote: 'Project brief received. Our engineering leads will send an architecture proposal within 24 hours.',
  call: 'Discovery call slot reserved. A Google Meet invite has been sent to your calendar email.',
}

export default function Contact() {
  usePageTitle('Contact Us — Code Ka Kida')
  const [searchParams, setSearchParams] = useSearchParams()
  const initialMode = searchParams.get('mode') === 'call' ? 'call' : 'quote'
  const [mode, setMode] = useState(initialMode)
  const [success, setSuccess] = useState(null)
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const nextMode = searchParams.get('mode') === 'call' ? 'call' : 'quote'
    setMode(nextMode)
    setSuccess(null)
    setError(null)
  }, [searchParams])

  function switchMode(nextMode) {
    setMode(nextMode)
    setSuccess(null)
    setError(null)
    if (nextMode === 'call') {
      setSearchParams({ mode: 'call' }, { replace: true })
    } else {
      setSearchParams({}, { replace: true })
    }
  }

  async function handleSubmit(event, submittedMode) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)

    const payload =
      submittedMode === 'quote'
        ? {
            type: 'quote',
            name: formData.get('name'),
            email: formData.get('email'),
            company: formData.get('company'),
            need: formData.get('need'),
            brief: formData.get('brief'),
          }
        : {
            type: 'call',
            name: formData.get('name'),
            email: formData.get('email'),
            slot: formData.get('slot'),
          }

    setSubmitting(true)
    setSuccess(null)
    setError(null)

    try {
      await submitContact(payload)
      setSuccess(successMessages[submittedMode])
      form.reset()
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 flex flex-col gap-12">
      {/* Page intro */}
      <div className="flex flex-col items-start gap-4 max-w-3xl">
        <StatusBadge tone="success" dot>
          ACCEPTING NEW BUILDS &amp; PRODUCT DEMOS
        </StatusBadge>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
          Start a project or book a technical call.
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
          Tell us what you are building for a fixed-scope estimate within 24 hours, or pick a slot to speak directly
          with our engineering leads.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Conversion card */}
        <div className="lg:col-span-7">
          <article className="flex flex-col gap-6 p-6 lg:p-8 rounded-md bg-light-surface-container-lowest border-[1.5px] border-light-on-surface shadow-tactile-lg">
            {/* Mode switcher */}
            <div
              className="grid grid-cols-2 gap-2 p-1.5 rounded bg-light-surface-container-low border border-light-outline-variant"
              role="tablist"
              aria-label="Contact mode"
            >
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`mode-${tab.id}`}
                  aria-selected={mode === tab.id}
                  aria-controls={`form-${tab.id}`}
                  onClick={() => switchMode(tab.id)}
                  className={`py-2.5 px-3 sm:px-4 rounded-sm font-body text-[13px] sm:text-label-lg transition-colors duration-state-change ${
                    mode === tab.id
                      ? 'bg-light-surface-container-lowest text-light-primary border border-light-outline-variant shadow-sm'
                      : 'text-light-on-surface-variant border border-transparent hover:text-light-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Quote form */}
            <form
              id="form-quote"
              onSubmit={(event) => handleSubmit(event, 'quote')}
              className={`${mode === 'quote' ? 'flex' : 'hidden'} flex-col gap-5`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5" htmlFor="quote-name">
                  <span className="font-label text-label-md text-light-on-surface">Full name</span>
                  <input
                    id="quote-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Rohan Deshmukh"
                    className="field"
                  />
                </label>

                <label className="flex flex-col gap-1.5" htmlFor="quote-email">
                  <span className="font-label text-label-md text-light-on-surface">Work email</span>
                  <div className="relative flex items-center">
                    <Icon
                      name="mail"
                      className="text-light-outline absolute left-3.5 pointer-events-none"
                    />
                    <input
                      id="quote-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      inputMode="email"
                      placeholder="rohan@vastracraft.in"
                      className="field pl-10"
                    />
                  </div>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5" htmlFor="quote-company">
                  <span className="font-label text-label-md text-light-on-surface">Company name</span>
                  <input
                    id="quote-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="VastraCraft Retail Pvt. Ltd."
                    className="field"
                  />
                </label>

                <label className="flex flex-col gap-1.5" htmlFor="quote-need">
                  <span className="font-label text-label-md text-light-on-surface">What do you need?</span>
                  <select id="quote-need" name="need" className="field">
                    <option>Custom e-Commerce Platform</option>
                    <option>Bespoke CRM System</option>
                    <option>KidaCommerce / KidaCRM License</option>
                    <option>Dedicated Engineering Pod</option>
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1.5" htmlFor="quote-brief">
                <span className="font-label text-label-md text-light-on-surface">Project brief &amp; target timeline</span>
                <textarea
                  id="quote-brief"
                  name="brief"
                  rows="4"
                  required
                  placeholder="Share your current stack, key workflows (e.g., ERP sync, WhatsApp CRM), and target launch month..."
                  className="field"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  NDA-ready. Architecture proposal within 24 hours.
                </span>
                <button type="submit" disabled={submitting} aria-busy={submitting} className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary border border-light-primary font-body text-label-lg shadow-tactile hover:bg-light-primary-container hover:-translate-y-0.5 active:translate-y-0 transition-transform duration-state-change ease-state-change disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:bg-light-primary">
                  {submitting ? 'Sending…' : 'Send Project Brief'}
                </button>
              </div>
            </form>

            {/* Discovery call form */}
            <form
              id="form-call"
              onSubmit={(event) => handleSubmit(event, 'call')}
              className={`${mode === 'call' ? 'flex' : 'hidden'} flex-col gap-5`}
            >
              <fieldset className="flex flex-col gap-2">
                <legend className="font-label text-label-md text-light-on-surface mb-2">
                  Select a 30-min IST slot
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {slots.map((slot) => (
                    <label key={slot.value} className="cursor-pointer">
                      <input
                        type="radio"
                        name="slot"
                        value={slot.value}
                        defaultChecked={slot.defaultChecked}
                        className="peer sr-only"
                      />
                      <div className="p-3 rounded border-[1.5px] border-light-outline-variant peer-checked:border-light-primary peer-checked:bg-light-surface-container-low peer-focus-visible:ring-2 peer-focus-visible:ring-light-primary text-center transition-colors duration-state-change">
                        <span className="block font-body text-label-lg text-light-on-surface">{slot.day}</span>
                        <span className="block font-label text-label-sm text-light-primary tabular-nums">
                          {slot.time}
                        </span>
                      </div>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5" htmlFor="call-name">
                  <span className="font-label text-label-md text-light-on-surface">Your name</span>
                  <input
                    id="call-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Ananya Iyer"
                    className="field"
                  />
                </label>

                <label className="flex flex-col gap-1.5" htmlFor="call-email">
                  <span className="font-label text-label-md text-light-on-surface">Calendar email</span>
                  <div className="relative flex items-center">
                    <Icon
                      name="mail"
                      className="text-light-outline absolute left-3.5 pointer-events-none"
                    />
                    <input
                      id="call-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      inputMode="email"
                      placeholder="ananya@nirmaansupply.in"
                      className="field pl-10"
                    />
                  </div>
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Google Meet invite sent immediately with Arjun &amp; Meera.
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  aria-busy={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary border border-light-primary font-body text-label-lg shadow-tactile hover:bg-light-primary-container hover:-translate-y-0.5 active:translate-y-0 transition-transform duration-state-change ease-state-change disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:bg-light-primary"
                >
                  <Icon name="calendar_today" />
                  {submitting ? 'Confirming…' : 'Confirm Discovery Call'}
                </button>
              </div>
            </form>

            {/* Error banner */}
            {error && (
              <div
                role="alert"
                className="p-4 rounded bg-light-surface-container-low border-[1.5px] border-light-error text-light-on-surface flex items-center gap-3"
              >
                <Icon name="error" size="text-[22px]" className="text-light-error shrink-0" />
                <p className="font-body text-body-md">{error}</p>
              </div>
            )}

            {/* Confirmation banner */}
            {success && (
              <div
                role="status"
                aria-live="polite"
                className="p-4 rounded bg-light-surface-container-low border-[1.5px] border-success text-light-on-surface flex items-center gap-3"
              >
                <Icon name="check_circle" size="text-[22px]" className="text-success shrink-0" />
                <p className="font-body text-body-md">{success}</p>
              </div>
            )}
          </article>
        </div>

        {/* Direct studio details */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <article className="flex flex-col gap-5 p-6 rounded-md bg-light-surface-container-low border border-light-outline-variant">
            <SectionLabel>DIRECT STUDIO CHANNELS</SectionLabel>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <Icon name="mail" size="text-[20px]" className="text-light-primary mt-0.5 shrink-0" />
                <div className="flex flex-col">
                  <a
                    href="mailto:hello@codekakida.in"
                    className="font-title text-title-md text-light-on-surface hover:text-light-primary"
                  >
                    hello@codekakida.in
                  </a>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    New builds, RFPs, and product licensing
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Icon name="call" size="text-[20px]" className="text-light-primary mt-0.5 shrink-0" />
                <div className="flex flex-col">
                  <a
                    href="tel:+918041287490"
                    className="font-title text-title-md text-light-on-surface tabular-nums hover:text-light-primary"
                  >
                    +91 80 4128 7490
                  </a>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Mon–Fri, 10:00 AM – 7:00 PM IST
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Icon name="location_on" size="text-[20px]" className="text-light-primary mt-0.5 shrink-0" />
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-light-on-surface">Indiranagar, Bengaluru</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    42, 100 Feet Road, Bengaluru 560038
                  </span>
                </div>
              </div>
            </div>
          </article>

          <article className="flex flex-col gap-4 p-6 rounded-md bg-light-surface-container-lowest border-[1.5px] border-light-outline-variant">
            <SectionLabel tone="tertiary">WHAT HAPPENS NEXT</SectionLabel>
            <ol className="flex flex-col gap-3">
              {[
                'A principal architect reviews your brief or current storefront/CRM bottlenecks.',
                'We run a focused 30-minute technical call to align on integrations and scope.',
                'You receive a clear milestone plan, fixed-sprint quote, and team roster.',
              ].map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="font-label text-label-md text-light-primary tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{step}</p>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </section>
  )
}

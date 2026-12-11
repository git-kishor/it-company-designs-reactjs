import { useState } from 'react'
import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle.js'
import Reveal from '../components/Reveal.jsx'
import CTABand from '../components/CTABand.jsx'
import { ArrowLink, Button, Icon, SectionLabel, StatusBadge } from '../components/ui.jsx'

const previews = {
  commerce: {
    title: 'Headless Checkout & ERP Sync',
    metric: '180ms TTFB',
    metricClass: 'text-success',
    body: 'Multi-warehouse stock allocation, GST-compliant invoicing, and instant Razorpay/Stripe checkout.',
  },
  crm: {
    title: 'Unified Lead & Order Pipeline',
    metric: '3.4x Velocity',
    metricClass: 'text-light-primary',
    body: 'Automated WhatsApp follow-ups, territory assignment, and live quote-to-invoice tracking in one view.',
  },
}

const services = [
  {
    icon: 'storefront',
    iconClass: 'bg-light-surface-container text-light-primary border-light-outline-variant',
    tag: 'D2C & B2B WHOLESALE',
    title: 'Custom e-Commerce Platforms',
    body: 'When plugin-heavy storefronts slow down your checkout or break on wholesale pricing tiers, we engineer clean, custom-built commerce platforms.',
    features: ['Custom tier & bulk pricing', 'Multi-warehouse ERP sync', 'Sub-second catalog search', 'GST & global tax rules'],
    timeline: 'TYPICAL LAUNCH: 6–10 WEEKS',
    cta: 'Scope an e-Commerce Build',
  },
  {
    icon: 'hub',
    iconClass: 'bg-accent-soft text-light-tertiary border-accent/30',
    tag: 'SALES & CLIENT OPS',
    title: 'Bespoke CRM & Ops Systems',
    body: 'Stop forcing your sales and support reps into bloated spreadsheets or rigid per-seat SaaS. We build CRMs around your exact deal stages.',
    features: [
      'WhatsApp & email triggers',
      'Role-based field pipelines',
      'Automated quote & invoice',
      'Zero per-seat license tax',
    ],
    timeline: 'TYPICAL LAUNCH: 4–8 WEEKS',
    cta: 'Scope a Custom CRM',
  },
]

const products = [
  {
    name: 'KidaCommerce Engine',
    badge: 'V2.4 RELEASE',
    badgeTone: 'accent',
    body: 'A modular headless storefront and order management core that deploys in days and scales to 50,000+ SKUs with full source ownership.',
    stack: 'NEXT.JS + POSTGRES + REDIS',
  },
  {
    name: 'KidaCRM Suite',
    badge: 'SELF-HOSTED OR CLOUD',
    badgeTone: 'success',
    body: 'Fast, keyboard-first CRM with native WhatsApp Business sync, automated lead scoring, and custom webhook workflows for growing teams.',
    stack: 'WHATSAPP + REST + WEBHOOKS',
  },
]

const outcomes = [
  {
    sector: 'D2C APPAREL',
    company: 'VastraCraft India',
    body: 'Replaced slow monolithic plugins with a custom headless storefront and automated return portal.',
    metric: '-38% checkout drop-off',
  },
  {
    sector: 'B2B DISTRIBUTION',
    company: 'Nirmaan Supply Co.',
    body: 'Deployed bespoke CRM + dealer ordering portal synced directly with Tally and regional warehouses.',
    metric: '3.4x faster quote-to-cash',
  },
  {
    sector: 'RETAIL PHARMACY',
    company: 'ArogyaCare Clinics',
    body: 'Built multi-city prescription e-Commerce and patient refill CRM with WhatsApp reminders.',
    metric: '18,000+ daily orders',
  },
]

export default function Home() {
  usePageTitle('Code Ka Kida — Custom e-Commerce, CRMs & Software Products')
  const [tab, setTab] = useState('commerce')
  const preview = previews[tab]

  return (
    <>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <StatusBadge>SOFTWARE SERVICES &amp; PRODUCTS</StatusBadge>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              Custom commerce &amp; CRM software, shipped by engineers who obsess over the details.
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Code Ka Kida builds custom e-Commerce platforms, bespoke CRMs, and ready-to-deploy SaaS products for
              retail and B2B teams outgrowing off-the-shelf templates.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button to="/contact">Request a Quote</Button>
              <Button to="/contact?mode=call" variant="secondary">
                <Icon name="calendar_today" />
                Book a Discovery Call
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 mt-2 border-t border-light-outline-variant w-full max-w-xl">
              <div className="flex flex-col gap-1">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">42+</span>
                <span className="font-label text-label-sm text-light-on-surface-variant">CUSTOM BUILDS SHIPPED</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-headline text-headline-md text-light-primary tabular-nums">99.98%</span>
                <span className="font-label text-label-sm text-light-on-surface-variant">PLATFORM UPTIME</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">14 Days</span>
                <span className="font-label text-label-sm text-light-on-surface-variant">SPRINT CADENCE</span>
              </div>
            </div>
          </div>

          <Reveal className="lg:col-span-5" delay={80}>
            <article className="flex flex-col gap-5 p-6 rounded-md bg-light-surface-container-lowest border-[1.5px] border-light-on-surface shadow-tactile-xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block w-2.5 h-2.5 rounded-full bg-success"
                    role="status"
                    aria-label="Live production systems"
                  />
                  <span className="font-label text-label-sm text-light-on-surface-variant">STUDIO ARCHITECTURE</span>
                </div>

                <div
                  className="inline-flex rounded bg-light-surface-container-low p-1 border border-light-outline-variant"
                  role="tablist"
                  aria-label="Platform preview"
                >
                  {Object.keys(previews).map((key) => (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={tab === key}
                      onClick={() => setTab(key)}
                      className={`px-2.5 py-1 rounded-sm font-label text-label-sm transition-colors duration-state-change ${
                        tab === key
                          ? 'bg-light-surface-container-lowest text-light-primary border border-light-outline-variant'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      {key === 'commerce' ? 'KidaCommerce' : 'KidaCRM'}
                    </button>
                  ))}
                </div>
              </div>

              <img
                src="/images/hero-workspace.jpg"
                alt="Code Ka Kida custom e-Commerce and CRM workspace on laptop and tablet"
                className="w-full h-56 object-cover rounded border border-light-outline-variant"
                width="640"
                height="224"
                loading="eager"
              />

              <div className="flex flex-col gap-3 min-h-[88px]" role="tabpanel" aria-live="polite">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-title text-title-md text-light-on-surface">{preview.title}</h2>
                  <span className={`font-label text-label-sm tabular-nums ${preview.metricClass}`}>{preview.metric}</span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">{preview.body}</p>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Software services */}
      <section className="bg-light-surface-container-low border-y-[1.5px] border-light-outline-variant py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-2xl">
              <SectionLabel>BESPOKE ENGINEERING SERVICES</SectionLabel>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                Software built around your operations, not the other way around.
              </h2>
            </div>
            <ArrowLink to="/contact">Discuss your architecture</ArrowLink>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 80} className="h-full">
                <article className="h-full flex flex-col justify-between gap-6 p-8 rounded-md bg-light-surface-container-lowest border-[1.5px] border-light-on-surface shadow-tactile-md">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`inline-flex items-center justify-center w-11 h-11 rounded border ${service.iconClass}`}
                      >
                        <Icon name={service.icon} size="text-[24px]" />
                      </span>
                      <span className="font-label text-label-sm text-light-secondary">{service.tag}</span>
                    </div>

                    <h3 className="font-headline text-headline-md text-light-on-surface">{service.title}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{service.body}</p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 font-body text-body-sm text-light-on-surface"
                        >
                          <Icon name="check_circle" size="text-[16px]" className="text-light-primary shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <footer className="pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
                    <span className="font-label text-label-sm text-light-on-surface-variant">{service.timeline}</span>
                    <ArrowLink to="/contact">{service.cta}</ArrowLink>
                  </footer>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship products */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 flex flex-col gap-10">
        <div className="flex flex-col gap-2 max-w-2xl">
          <SectionLabel tone="tertiary">READY-TO-DEPLOY PRODUCTS</SectionLabel>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
            Our software products, battle-tested in production.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {products.map((product, index) => (
            <Reveal key={product.name} delay={index * 80} className="h-full">
              <article className="h-full flex flex-col justify-between gap-6 p-6 rounded-md bg-light-surface-container-lowest border-[1.5px] border-light-outline-variant transition-shadow duration-state-change hover:shadow-tactile-md">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-title text-title-lg text-light-on-surface">{product.name}</h3>
                    <StatusBadge tone={product.badgeTone}>{product.badge}</StatusBadge>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{product.body}</p>
                </div>
                <footer className="pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
                  <span className="font-label text-label-sm text-light-on-surface-variant">{product.stack}</span>
                  <ArrowLink to="/contact">Request Product Demo</ArrowLink>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Client outcomes */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-16 flex flex-col gap-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-light-outline-variant pb-4">
          <h2 className="font-headline text-headline-md text-light-on-surface">Recent client outcomes</h2>
          <Link to="/about" className="font-body text-label-lg text-light-primary hover:underline">
            Meet the engineering team
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {outcomes.map((outcome, index) => (
            <Reveal key={outcome.company} delay={index * 70} className="h-full">
              <article className="h-full flex flex-col justify-between gap-4 p-6 rounded-md bg-light-surface-container-low border border-light-outline-variant">
                <div className="flex flex-col gap-2">
                  <span className="font-label text-label-sm text-light-primary">{outcome.sector}</span>
                  <h3 className="font-title text-title-md text-light-on-surface">{outcome.company}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{outcome.body}</p>
                </div>
                <p className="font-headline text-title-lg text-light-on-surface tabular-nums pt-2 border-t border-light-outline-variant">
                  {outcome.metric}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CTABand
        title="Ready to replace brittle workarounds with software that fits?"
        body="Share your requirements for a fixed-scope quote, or book a 30-minute technical discovery call with our lead architects."
      />
    </>
  )
}

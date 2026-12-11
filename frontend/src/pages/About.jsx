import usePageTitle from '../hooks/usePageTitle.js'
import Reveal from '../components/Reveal.jsx'
import CTABand from '../components/CTABand.jsx'
import { SectionLabel, StatusBadge } from '../components/ui.jsx'

const principles = [
  {
    index: '01 / OWNERSHIP',
    title: 'You own every line of code',
    body: 'Whether we build a custom storefront or deploy KidaCRM, you receive clean repositories, documentation, and zero vendor lock-in.',
  },
  {
    index: '02 / OPERATIONS FIRST',
    title: 'Built for real warehouse & sales teams',
    body: 'We shadow your ops and sales reps before writing schema migrations—so your CRM and inventory tools match how work actually happens.',
  },
  {
    index: '03 / CADENCE',
    title: 'Weekly staging drops',
    body: 'Every Friday you test live features on staging with direct Slack access to the engineers shipping your platform.',
  },
]

const leaders = [
  {
    name: 'Arjun Kulkarni',
    role: 'CO-FOUNDER & PRINCIPAL ARCHITECT',
    body: '11 years designing high-throughput checkout engines and ERP integrations. Leads KidaCommerce architecture and enterprise migrations.',
    image: '/images/arjun-kulkarni-photo.jpg',
    alt: 'Portrait of Arjun Kulkarni, Co-Founder and Principal Systems Architect',
  },
  {
    name: 'Meera Nair',
    role: 'CO-FOUNDER & PRODUCT ENGINEERING',
    body: 'Former staff engineer in B2B SaaS. Leads KidaCRM product design, automated sales workflows, and dedicated client engineering pods.',
    image: '/images/meera-nair-photo.jpg',
    alt: 'Portrait of Meera Nair, Co-Founder and Head of Product Engineering',
  },
]

const stack = ['Next.js & TypeScript', 'Node.js & Go', 'PostgreSQL & Redis', 'Razorpay / Stripe', 'WhatsApp Cloud API']

export default function About() {
  usePageTitle('About Us — Code Ka Kida')

  return (
    <>
      {/* Story hero */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 flex flex-col gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 flex flex-col items-start gap-5">
            <StatusBadge>OUR STUDIO STORY</StatusBadge>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              Why we’re called Code Ka Kida.
            </h1>
          </div>

          <div className="lg:col-span-5">
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              In Hindi, having a “kida” means having an unstoppable itch to solve a problem properly. Founded in
              Bengaluru in 2021, we are a 24-person engineering studio and product lab obsessed with clean commerce and
              CRM architecture.
            </p>
          </div>
        </div>

        <Reveal className="rounded-md overflow-hidden border-[1.5px] border-light-on-surface shadow-tactile-lg">
          <img
            src="/images/studio-team-photo.jpg"
            alt="Code Ka Kida engineers and product designers collaborating in the Bengaluru studio"
            className="w-full h-[380px] lg:h-[460px] object-cover"
            width="1280"
            height="460"
            loading="eager"
          />
        </Reveal>
      </section>

      {/* Engineering principles */}
      <section className="bg-light-surface-container-low border-y-[1.5px] border-light-outline-variant py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-10">
          <div className="flex flex-col gap-2 max-w-2xl">
            <SectionLabel>HOW WE WORK</SectionLabel>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Senior engineers on every build, zero hand-offs to juniors.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {principles.map((principle, index) => (
              <Reveal key={principle.index} delay={index * 70} className="h-full">
                <article className="h-full flex flex-col gap-3 p-6 rounded-md bg-light-surface-container-lowest border-[1.5px] border-light-on-surface shadow-tactile-md">
                  <span className="font-label text-label-md text-light-primary">{principle.index}</span>
                  <h3 className="font-title text-title-lg text-light-on-surface">{principle.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{principle.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 flex flex-col gap-10">
        <div className="flex flex-col gap-2 max-w-2xl">
          <SectionLabel tone="tertiary">LEADERSHIP</SectionLabel>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            Founders who still ship production code.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {leaders.map((leader, index) => (
            <Reveal key={leader.name} delay={index * 80} className="h-full">
              <article className="h-full flex flex-col sm:flex-row gap-6 p-6 rounded-md bg-light-surface-container-lowest border-[1.5px] border-light-outline-variant items-start">
                <img
                  src={leader.image}
                  alt={leader.alt}
                  className="w-28 h-28 rounded-md object-cover border border-light-outline-variant shrink-0"
                  width="112"
                  height="112"
                  loading="lazy"
                />
                <div className="flex flex-col gap-2">
                  <h3 className="font-title text-title-lg text-light-on-surface">{leader.name}</h3>
                  <span className="font-label text-label-sm text-light-primary">{leader.role}</span>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">{leader.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Core stack */}
        <div className="p-6 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col md:flex-row md:items-center justify-between gap-4">
          <span className="font-label text-label-md text-light-on-surface">CORE ENGINEERING STACK</span>
          <div className="flex flex-wrap items-center gap-2.5">
            {stack.map((item) => (
              <span
                key={item}
                className="px-3 py-1 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Want to work with a squad that sweats the architecture?"
        body="Tell us what you are building or book a 30-minute call with Arjun and Meera."
      />
    </>
  )
}

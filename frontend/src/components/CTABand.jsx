import { Button } from './ui.jsx'

export default function CTABand({ title, body }) {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-16">
      <div className="p-8 lg:p-12 rounded-md bg-light-primary text-light-on-primary border-[1.5px] border-light-on-surface shadow-tactile-xl flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="flex flex-col gap-3 max-w-2xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-primary text-balance">
            {title}
          </h2>
          <p className="font-body text-body-md text-light-on-primary/90 text-pretty">{body}</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Button to="/contact" variant="surface">
            Request a Quote
          </Button>
          <Button to="/contact?mode=call" variant="outline">
            Book a Discovery Call
          </Button>
        </div>
      </div>
    </section>
  )
}

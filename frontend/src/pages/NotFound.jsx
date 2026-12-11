import usePageTitle from '../hooks/usePageTitle.js'
import { Button, SectionLabel } from '../components/ui.jsx'

export default function NotFound() {
  usePageTitle('Page not found — Code Ka Kida')

  return (
    <section className="max-w-2xl mx-auto px-6 lg:px-12 py-24 flex flex-col items-start gap-6">
      <SectionLabel tone="variant">ERROR 404</SectionLabel>
      <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
        This page shipped somewhere else.
      </h1>
      <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
        The page you are looking for does not exist or has moved. Head back to the studio homepage to keep exploring.
      </p>
      <Button to="/">Back to Home</Button>
    </section>
  )
}

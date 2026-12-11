import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="bg-light-surface-container-low border-t-[1.5px] border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <Logo size={28} withCaret={false} />
            <span className="font-headline text-title-lg text-light-on-surface">Code Ka Kida</span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant max-w-sm">
            Custom e-Commerce platforms, bespoke CRMs, and production SaaS products engineered in Bengaluru for
            ambitious teams worldwide.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2">
          <span className="font-label text-label-sm text-light-on-surface">PAGES</span>
          <Link to="/" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary">
            Home
          </Link>
          <Link to="/about" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary">
            About Us
          </Link>
          <Link
            to="/contact"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            Contact Us
          </Link>
        </div>

        <div className="md:col-span-4 flex flex-col gap-2">
          <span className="font-label text-label-sm text-light-on-surface">STUDIO CONTACT</span>
          <a
            href="mailto:hello@codekakida.in"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            hello@codekakida.in
          </a>
          <a
            href="tel:+918041287490"
            className="font-body text-body-sm text-light-on-surface-variant tabular-nums hover:text-light-primary"
          >
            +91 80 4128 7490
          </a>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            100 Feet Road, Indiranagar, Bengaluru 560038
          </span>
        </div>
      </div>

      <div className="border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-body text-body-sm text-light-on-surface-variant">
            © {new Date().getFullYear()} Code Ka Kida Software Pvt. Ltd.
          </span>
          <span className="font-label text-label-sm text-light-on-surface-variant">BUILT WITH PRECISION</span>
        </div>
      </div>
    </footer>
  )
}

import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { LogoLink } from './Logo.jsx'
import { Button, Icon } from './ui.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact Us' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const navClass = ({ isActive }) =>
    `nav-link ${
      isActive
        ? 'text-light-primary border-light-primary'
        : 'text-light-on-surface-variant border-transparent hover:text-light-on-surface'
    }`

  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b-[1.5px] border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-6">
        <LogoLink />

        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={navClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button to="/contact" className="hidden sm:inline-flex">
            Request a Quote
          </Button>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded border-[1.5px] border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? 'close' : 'menu'} size="text-[22px]" />
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="md:hidden border-t border-light-outline-variant bg-light-surface">
          <nav aria-label="Primary mobile" className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-3 rounded font-body text-label-lg ${
                    isActive
                      ? 'text-light-primary bg-light-surface-container-low'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Button to="/contact" className="mt-2 sm:hidden">
              Request a Quote
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}

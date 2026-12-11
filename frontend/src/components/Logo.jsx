import { Link } from 'react-router-dom'

export default function Logo({ size = 36, withCaret = true, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect x="1.5" y="1.5" width="33" height="33" rx="8" fill="#0037B0" stroke="#1A1B23" strokeWidth="1.5" />
      <path
        d="M12.5 13L8.5 18L12.5 23"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23.5 13L27.5 18L23.5 23"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="18" r="3.5" fill="#D97706" />
      {withCaret && (
        <path
          d="M16 12.5L18 14.5L20 12.5"
          stroke="#FFEDE3"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  )
}

export function LogoLink({ size = 36, withCaret = true }) {
  return (
    <Link
      to="/"
      className="flex items-center gap-3 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
      aria-label="Code Ka Kida home"
    >
      <Logo size={size} withCaret={withCaret} />
      <span className="font-headline text-title-lg text-light-on-surface">Code Ka Kida</span>
    </Link>
  )
}

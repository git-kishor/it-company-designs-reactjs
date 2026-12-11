import { Link } from 'react-router-dom'

const buttonVariants = {
  primary:
    'bg-light-primary text-light-on-primary border border-light-primary shadow-tactile hover:bg-light-primary-container hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'bg-light-surface-container-lowest text-light-on-surface border-[1.5px] border-light-on-surface shadow-tactile-sm hover:bg-light-surface-container-low hover:-translate-y-0.5 active:translate-y-0',
  surface:
    'bg-light-surface-container-lowest text-light-on-surface border-[1.5px] border-light-on-surface shadow-tactile-white hover:-translate-y-0.5 active:translate-y-0',
  outline:
    'bg-transparent text-light-on-primary border-[1.5px] border-light-on-primary hover:bg-light-primary-container',
}

const buttonBase =
  'inline-flex items-center justify-center gap-2 px-5 py-3 rounded font-body text-label-lg transition-transform duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2'

export function Button({ to, href, variant = 'primary', className = '', children, ...props }) {
  const classes = `${buttonBase} ${buttonVariants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}

export function Icon({ name, size = 'text-[18px]', className = '' }) {
  return (
    <span className={`material-symbols-outlined ${size} ${className}`} aria-hidden="true">
      {name}
    </span>
  )
}

export function ArrowLink({ to, children }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-primary hover:underline"
    >
      <span>{children}</span>
      <Icon name="arrow_forward" />
    </Link>
  )
}

export function StatusBadge({ tone = 'accent', children, dot = false }) {
  const tones = {
    accent: 'bg-accent-soft text-light-tertiary border-accent/30',
    success: 'bg-light-surface-container-low text-success border-success/30',
    neutral: 'bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant',
  }

  return (
    <span
      role="status"
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border font-label text-label-sm ${tones[tone]}`}
    >
      {dot && <span className="inline-block w-2 h-2 rounded-full bg-success" aria-hidden="true" />}
      {children}
    </span>
  )
}

export function SectionLabel({ children, tone = 'primary', className = '' }) {
  const tones = {
    primary: 'text-light-primary',
    tertiary: 'text-light-tertiary',
    variant: 'text-light-on-surface-variant',
  }

  return <span className={`font-label text-label-md ${tones[tone]} ${className}`}>{children}</span>
}

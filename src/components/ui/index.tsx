import clsx from 'clsx'
import type { ButtonHTMLAttributes, HTMLAttributes } from 'react'

// ─── Button ───────────────────────────────────────────────────────────────────

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
}

export function Button({
  variant = 'secondary',
  size = 'md',
  loading,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={clsx(
        'inline-flex items-center justify-center gap-2 font-mono rounded-lg border transition-all',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        size === 'sm' && 'text-xs px-3 py-1.5',
        size === 'md' && 'text-sm px-4 py-2',
        size === 'lg' && 'text-sm px-6 py-3',
        variant === 'primary' &&
          'bg-accent-green text-bg-base border-accent-green hover:bg-accent-green/90 font-medium',
        variant === 'secondary' &&
          'bg-bg-elevated border-border-default text-text-primary hover:bg-bg-overlay hover:border-border-strong',
        variant === 'ghost' &&
          'bg-transparent border-transparent text-text-secondary hover:text-text-primary hover:bg-bg-overlay',
        variant === 'danger' &&
          'bg-accent-red/10 border-accent-red/30 text-accent-red hover:bg-accent-red/20',
        className,
      )}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : null}
      {children}
    </button>
  )
}

// ─── Badge ────────────────────────────────────────────────────────────────────

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'green' | 'red' | 'amber' | 'blue' | 'gray'
}

export function Badge({ variant = 'gray', children, className, ...props }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 text-[10px] font-mono px-1.5 py-0.5 rounded',
        variant === 'green' && 'bg-accent-green/12 text-accent-green border border-accent-green/25',
        variant === 'red' && 'bg-accent-red/12 text-accent-red border border-accent-red/25',
        variant === 'amber' && 'bg-accent-amber/12 text-accent-amber border border-accent-amber/25',
        variant === 'blue' && 'bg-accent-blue/12 text-accent-blue border border-accent-blue/25',
        variant === 'gray' && 'bg-bg-elevated text-text-secondary border border-border-subtle',
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}

// ─── Card ─────────────────────────────────────────────────────────────────────

export function Card({ children, className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={clsx(
        'rounded-xl border border-border-subtle bg-bg-surface',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

// ─── Spinner ──────────────────────────────────────────────────────────────────

export function Spinner({ size = 16 }: { size?: number }) {
  return (
    <span
      className="inline-block border-2 border-current border-t-transparent rounded-full animate-spin text-text-tertiary"
      style={{ width: size, height: size }}
    />
  )
}

// ─── Empty state ──────────────────────────────────────────────────────────────

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: React.ReactNode
  title: string
  description?: string
  action?: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
      <div className="text-text-tertiary mb-4 opacity-50">{icon}</div>
      <h3 className="font-mono font-medium text-text-primary mb-2">{title}</h3>
      {description && <p className="text-sm font-mono text-text-tertiary max-w-xs">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

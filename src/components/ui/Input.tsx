import type { InputHTMLAttributes, ReactNode } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode
  trailing?: ReactNode
}

export function Input({ icon, trailing, className = '', ...props }: InputProps) {
  return (
    <div className="relative">
      {icon && (
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted">
          {icon}
        </span>
      )}
      <input
        className={[
          'w-full rounded-xl border border-transparent bg-input py-3.5 text-[15px] text-navy placeholder:text-muted focus:border-gold/40 focus:outline-none focus:ring-2 focus:ring-gold/20',
          icon ? 'pl-11' : 'px-4',
          trailing ? 'pr-11' : 'pr-4',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      />
      {trailing && (
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted">
          {trailing}
        </span>
      )}
    </div>
  )
}

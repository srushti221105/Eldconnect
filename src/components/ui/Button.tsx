import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'ghost' | 'outline'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  children: ReactNode
  fullWidth?: boolean
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-gold text-navy hover:bg-gold-hover font-semibold shadow-sm',
  ghost:
    'bg-transparent text-subtle hover:bg-gray-50 font-medium',
  outline:
    'border border-gray-200 bg-white text-subtle hover:bg-gray-50 font-medium',
}

export function Button({
  variant = 'primary',
  children,
  fullWidth = false,
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-[15px] transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50',
        variantStyles[variant],
        fullWidth ? 'w-full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </button>
  )
}

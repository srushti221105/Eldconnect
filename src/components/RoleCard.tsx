import type { LucideIcon } from 'lucide-react'

interface RoleCardProps {
  label: string
  icon: LucideIcon
  iconBg: string
  cardBg: string
  textColor: string
  onClick: () => void
}

export function RoleCard({
  label,
  icon: Icon,
  iconBg,
  cardBg,
  textColor,
  onClick,
}: RoleCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-col items-center gap-3 rounded-2xl px-3 py-5 transition-all duration-150 hover:scale-[1.02] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/40"
      style={{ backgroundColor: cardBg }}
    >
      <span
        className="flex h-12 w-12 items-center justify-center rounded-full text-white shadow-sm transition-transform group-hover:scale-105"
        style={{ backgroundColor: iconBg }}
      >
        <Icon className="h-5 w-5" strokeWidth={2} />
      </span>
      <span
        className="text-center text-[13px] font-semibold leading-tight"
        style={{ color: textColor }}
      >
        {label}
      </span>
    </button>
  )
}

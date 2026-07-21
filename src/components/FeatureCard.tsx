import type { LucideIcon } from 'lucide-react'

interface FeatureCardProps {
  label: string
  icon: LucideIcon
  onClick?: () => void
}

export function FeatureCard({ label, icon: Icon, onClick }: FeatureCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-card-blue px-4 py-8 transition-colors duration-150 hover:bg-card-blue-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-navy/20"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-xl text-navy">
        <Icon className="h-7 w-7" strokeWidth={1.75} />
      </span>
      <span className="text-center text-[14px] font-semibold leading-snug text-navy">
        {label}
      </span>
    </button>
  )
}

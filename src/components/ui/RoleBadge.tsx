import type { ReactNode } from 'react'

interface RoleBadgeProps {
  icon: ReactNode
  label: string
}

export function RoleBadge({ icon, label }: RoleBadgeProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-[13px] font-medium text-navy shadow-sm">
      <span className="flex h-5 w-5 items-center justify-center text-navy">{icon}</span>
      {label}
    </span>
  )
}

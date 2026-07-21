import { motion } from 'framer-motion'
import { HiArrowRightOnRectangle } from 'react-icons/hi2'

export function DashboardHeader({ title, subtitle, icon: Icon, iconClass, onSignOut }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex items-start gap-4">
        <span
          className={[
            'flex h-12 w-12 shrink-0 items-center justify-center rounded-full shadow-sm',
            iconClass,
          ].join(' ')}
        >
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-[22px] font-bold leading-tight text-navy lg:text-2xl">
            {title}
          </h2>
          <p className="mt-1 text-[14px] font-normal text-muted">{subtitle}</p>
        </div>
      </div>

      <motion.button
        type="button"
        onClick={onSignOut}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        className="inline-flex shrink-0 items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-[13px] font-medium text-subtle shadow-sm transition-colors hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
      >
        <HiArrowRightOnRectangle className="h-4 w-4" />
        Sign out
      </motion.button>
    </div>
  )
}

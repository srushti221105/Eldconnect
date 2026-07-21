import { motion } from 'framer-motion'

export function FeatureCard({ label, icon: Icon, cardClass, iconClass, textClass, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={[
        'flex flex-col items-center gap-3 rounded-[24px] px-3 py-6',
        'shadow-[0_4px_20px_rgba(27,52,100,0.06)]',
        'transition-shadow duration-200 hover:shadow-[0_8px_28px_rgba(27,52,100,0.12)]',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 focus-visible:ring-offset-2',
        cardClass,
      ].join(' ')}
    >
      <span
        className={[
          'flex h-16 w-16 items-center justify-center rounded-full shadow-sm',
          iconClass,
        ].join(' ')}
      >
        <Icon className="h-7 w-7" />
      </span>
      <span
        className={[
          'px-1 text-center text-[13px] font-semibold leading-snug',
          textClass,
        ].join(' ')}
      >
        {label}
      </span>
    </motion.button>
  )
}

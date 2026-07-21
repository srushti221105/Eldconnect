import { FaHeart } from 'react-icons/fa6'

export function WelcomeBanner() {
  return (
    <div className="mt-8 flex items-center gap-3 rounded-2xl bg-gold-light px-5 py-4">
      <FaHeart className="h-5 w-5 text-gold" />
      <p className="text-[14px] font-medium text-navy">
        Welcome back! Select a feature to get started.
      </p>
    </div>
  )
}

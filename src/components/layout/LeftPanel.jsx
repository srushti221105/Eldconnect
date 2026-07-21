import { FaHeart } from 'react-icons/fa6'
import { FEATURE_BADGES } from '../../data/roles'
import { Logo } from '../common/Logo'

export function LeftPanel() {
  return (
    <aside className="flex w-full flex-col bg-cream-panel px-8 py-10 lg:w-[42%] lg:px-12 lg:py-14">
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <h1 className="text-[28px] font-bold leading-tight text-navy lg:text-[32px]">
          Welcome Back!
        </h1>
        <p className="mt-2 max-w-[280px] text-[15px] font-normal leading-relaxed text-muted">
          Login to continue your care journey.
        </p>

        <div
          className="relative mt-10 flex h-[200px] w-[200px] items-center justify-center lg:mt-14"
          aria-hidden="true"
        >
          <div className="absolute inset-0 rounded-full bg-gold-pale/90 shadow-[0_0_40px_rgba(245,184,0,0.15)]" />
          <div className="absolute inset-[18px] rounded-full bg-gold-light/80 shadow-[0_0_24px_rgba(245,184,0,0.2)]" />
          <div className="absolute inset-[36px] flex items-center justify-center rounded-full bg-gold shadow-[0_8px_32px_rgba(245,184,0,0.45)]">
            <FaHeart className="h-10 w-10 text-navy" />
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-2.5 lg:mt-10">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {FEATURE_BADGES.slice(0, 2).map((badge) => (
              <span
                key={badge}
                className="rounded-full bg-gold-light px-4 py-2 text-[13px] font-medium text-navy"
              >
                {badge}
              </span>
            ))}
          </div>
          <span className="rounded-full bg-gold-light px-4 py-2 text-[13px] font-medium text-navy">
            {FEATURE_BADGES[2]}
          </span>
        </div>
      </div>

      <div className="mt-10 lg:mt-8">
        <Logo />
      </div>
    </aside>
  )
}

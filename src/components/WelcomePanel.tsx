import { Heart } from 'lucide-react'

const FEATURES = ['Trusted Care', 'Family Connected', '24/7 Support']

export function WelcomePanel() {
  return (
    <div className="flex h-full min-h-[320px] flex-col items-center justify-between px-8 py-10 lg:min-h-screen lg:px-12 lg:py-14">
      <div className="flex w-full max-w-[360px] flex-col items-center text-center">
        <h1 className="text-[28px] font-bold leading-tight text-navy lg:text-[32px]">
          Welcome Back!
        </h1>
        <p className="mt-2 text-[15px] text-muted">
          Login to continue your care journey.
        </p>

        <div className="relative mt-10 flex h-[180px] w-[180px] items-center justify-center lg:mt-14 lg:h-[200px] lg:w-[200px]">
          <div className="absolute inset-0 rounded-full bg-gold-pale/80" />
          <div className="absolute inset-[18px] rounded-full bg-gold-light/90" />
          <div className="absolute inset-[36px] flex items-center justify-center rounded-full bg-gold shadow-[0_4px_20px_rgba(245,184,0,0.35)]">
            <Heart
              className="h-10 w-10 fill-navy text-navy lg:h-11 lg:w-11"
              strokeWidth={0}
            />
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-2.5 lg:mt-10">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {FEATURES.slice(0, 2).map((feature) => (
              <span
                key={feature}
                className="rounded-full bg-gold-light px-4 py-2 text-[13px] font-medium text-navy"
              >
                {feature}
              </span>
            ))}
          </div>
          <span className="rounded-full bg-gold-light px-4 py-2 text-[13px] font-medium text-navy">
            {FEATURES[2]}
          </span>
        </div>
      </div>

      <div className="mt-10 text-center lg:mt-0">
        <p className="text-[22px] font-bold text-navy lg:text-[24px]">
          ElderCare Connect
        </p>
        <p className="mt-1 text-[13px] text-muted">
          Compassion • Care • Connect
        </p>
      </div>
    </div>
  )
}

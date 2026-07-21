import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { FeatureCard } from '../components/cards/FeatureCard'
import { DashboardHeader } from '../components/dashboard/DashboardHeader'
import { WelcomeBanner } from '../components/dashboard/WelcomeBanner'
import { DashboardShell } from '../components/layout/DashboardShell'
import { DASHBOARD_CONFIG, DASHBOARD_ROLE_IDS } from '../data/dashboardFeatures'

export default function WorkerDashboard() {
  const { role } = useParams()
  const navigate = useNavigate()

  if (!DASHBOARD_ROLE_IDS.includes(role)) {
    return <Navigate to="/" replace />
  }

  const config = DASHBOARD_CONFIG[role]
  const { title, subtitle, icon, iconClass, cardClass, textClass, features } = config

  return (
    <DashboardShell>
      <div className="mx-auto flex w-full max-w-[620px] flex-1 flex-col">
        <DashboardHeader
          title={title}
          subtitle={subtitle}
          icon={icon}
          iconClass={iconClass}
          onSignOut={() => navigate('/')}
        />

        <div className="mt-10 grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {features.map((feature) => (
            <FeatureCard
              key={feature.label}
              label={feature.label}
              icon={feature.icon}
              cardClass={cardClass}
              iconClass={iconClass}
              textClass={textClass}
            />
          ))}
        </div>

        <WelcomeBanner />
      </div>
    </DashboardShell>
  )
}

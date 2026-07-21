import { useNavigate } from 'react-router-dom'
import { LeftPanel } from '../components/layout/LeftPanel'
import { RoleCard } from '../components/cards/RoleCard'
import { ROLES } from '../data/roles'

export default function RoleSelection() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-page-bg px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-[1280px] flex-col overflow-hidden rounded-[32px] bg-white shadow-[0_8px_40px_rgba(27,52,100,0.08)] lg:min-h-[calc(100vh-4rem)] lg:flex-row">
        <LeftPanel />

        <section className="flex flex-1 flex-col justify-center bg-white px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
          <div className="mx-auto w-full max-w-[580px]">
            <header className="text-center">
              <h2 className="text-[26px] font-bold leading-tight text-navy lg:text-[28px]">
                Who are you?
              </h2>
              <p className="mt-2 text-[15px] font-normal text-muted">
                Select your role to continue
              </p>
            </header>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {ROLES.map((role) => (
                <RoleCard
                  key={role.id}
                  label={role.label}
                  icon={role.icon}
                  cardClass={role.cardClass}
                  iconClass={role.iconClass}
                  textClass={role.textClass}
                  onClick={() => navigate(`/login/${role.id}`)}
                />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

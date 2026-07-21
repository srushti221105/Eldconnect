import {
  ShieldCheck,
  Phone,
  HandHeart,
  Stethoscope,
  Home,
  Users,
  Heart,
  Gift,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { SplitLayout } from '../components/layout/SplitLayout'
import { WelcomePanel } from '../components/WelcomePanel'
import { RoleCard } from '../components/RoleCard'
import type { RoleConfig } from '../types'

const ROLES: RoleConfig[] = [
  {
    id: 'admin',
    label: 'Admin',
    iconBg: '#475569',
    cardBg: '#E8EDF5',
    textColor: '#334155',
  },
  {
    id: 'receptionist',
    label: 'Receptionist',
    iconBg: '#2563EB',
    cardBg: '#DBEAFE',
    textColor: '#1D4ED8',
  },
  {
    id: 'caregiver',
    label: 'Caregiver',
    iconBg: '#16A34A',
    cardBg: '#DCFCE7',
    textColor: '#15803D',
  },
  {
    id: 'doctor',
    label: 'Doctor',
    iconBg: '#9333EA',
    cardBg: '#F3E8FF',
    textColor: '#7E22CE',
  },
  {
    id: 'resident',
    label: 'Resident',
    iconBg: '#EA580C',
    cardBg: '#FFEDD5',
    textColor: '#C2410C',
  },
  {
    id: 'family',
    label: 'Family Member',
    iconBg: '#0891B2',
    cardBg: '#CFFAFE',
    textColor: '#0E7490',
  },
  {
    id: 'volunteer',
    label: 'Volunteer',
    iconBg: '#DB2777',
    cardBg: '#FCE7F3',
    textColor: '#BE185D',
  },
  {
    id: 'donor',
    label: 'Donor / Sponsor',
    iconBg: '#65A30D',
    cardBg: '#ECFCCB',
    textColor: '#4D7C0F',
  },
]

const ROLE_ICONS = {
  admin: ShieldCheck,
  receptionist: Phone,
  caregiver: HandHeart,
  doctor: Stethoscope,
  resident: Home,
  family: Users,
  volunteer: Heart,
  donor: Gift,
}

export function RoleSelectionPage() {
  const navigate = useNavigate()

  return (
    <SplitLayout
      left={<WelcomePanel />}
      right={
        <div className="flex flex-1 flex-col px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
          <div className="mx-auto w-full max-w-[560px]">
            <div className="text-center">
              <h2 className="text-[26px] font-bold text-navy lg:text-[28px]">
                Who are you?
              </h2>
              <p className="mt-2 text-[15px] text-muted">
                Select your role to continue
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {ROLES.map((role) => (
                <RoleCard
                  key={role.id}
                  label={role.label}
                  icon={ROLE_ICONS[role.id]}
                  iconBg={role.iconBg}
                  cardBg={role.cardBg}
                  textColor={role.textColor}
                  onClick={() => navigate(`/login/${role.id}`)}
                />
              ))}
            </div>
          </div>
        </div>
      }
    />
  )
}

export { ROLES }

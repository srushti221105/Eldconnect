import { useState } from 'react'
import {
  ChevronLeft,
  Eye,
  EyeOff,
  Gift,
  HandHeart,
  Heart,
  Home,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { SplitLayout } from '../components/layout/SplitLayout'
import { WelcomePanel } from '../components/WelcomePanel'
import { Button } from '../components/ui/Button'
import { Checkbox } from '../components/ui/Checkbox'
import { Input } from '../components/ui/Input'
import { RoleBadge } from '../components/ui/RoleBadge'
import { SocialLoginButtons } from '../components/SocialLoginButtons'
import type { UserRole } from '../types'

const ROLE_META: Record<UserRole, { label: string; icon: React.ReactNode }> = {
  admin: { label: 'Admin', icon: <ShieldCheck className="h-4 w-4" /> },
  receptionist: { label: 'Receptionist', icon: <Phone className="h-4 w-4" /> },
  caregiver: { label: 'Caregiver', icon: <HandHeart className="h-4 w-4" /> },
  doctor: { label: 'Doctor', icon: <Stethoscope className="h-4 w-4" /> },
  resident: { label: 'Resident', icon: <Home className="h-4 w-4" /> },
  family: { label: 'Family Member', icon: <Users className="h-4 w-4" /> },
  volunteer: { label: 'Volunteer', icon: <Heart className="h-4 w-4" /> },
  donor: { label: 'Donor / Sponsor', icon: <Gift className="h-4 w-4" /> },
}

export function LoginPage() {
  const { role = 'admin' } = useParams<{ role: UserRole }>()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)

  const roleMeta = ROLE_META[role as UserRole] ?? ROLE_META.admin

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    navigate(`/dashboard/${role}`)
  }

  return (
    <SplitLayout
      left={<WelcomePanel />}
      right={
        <div className="flex flex-1 flex-col px-6 py-8 sm:px-10 lg:px-14 lg:py-10">
          <div className="mx-auto w-full max-w-[420px]">
            <div className="flex items-center justify-between">
              <Link
                to="/"
                className="inline-flex items-center gap-1 text-[14px] font-medium text-subtle transition-colors hover:text-navy"
              >
                <ChevronLeft className="h-4 w-4" />
                Back
              </Link>
              <RoleBadge icon={roleMeta.icon} label={roleMeta.label} />
            </div>

            <div className="mt-10 text-center">
              <h2 className="text-[24px] font-bold text-navy">ElderCare Connect</h2>
              <p className="mt-1.5 text-[14px] text-muted">
                Smart Care. Connected Families.
              </p>
            </div>

            <form onSubmit={handleLogin} className="mt-8 space-y-4">
              <Input
                type="text"
                placeholder="Email / Phone"
                icon={<Mail className="h-[18px] w-[18px]" />}
                autoComplete="username"
              />
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                icon={<Lock className="h-[18px] w-[18px]" />}
                autoComplete="current-password"
                trailing={
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="pointer-events-auto text-muted transition-colors hover:text-navy"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff className="h-[18px] w-[18px]" />
                    ) : (
                      <Eye className="h-[18px] w-[18px]" />
                    )}
                  </button>
                }
              />

              <div className="flex items-center justify-between pt-1">
                <Checkbox label="Remember Me" />
                <button
                  type="button"
                  className="text-[14px] font-medium text-gold transition-colors hover:text-gold-hover"
                >
                  Forgot Password?
                </button>
              </div>

              <Button type="submit" fullWidth className="mt-2 py-3.5">
                Login
              </Button>
            </form>

            <div className="mt-8">
              <div className="relative flex items-center">
                <div className="flex-1 border-t border-gray-200" />
                <span className="px-4 text-[13px] text-muted">or continue with</span>
                <div className="flex-1 border-t border-gray-200" />
              </div>
              <div className="mt-6">
                <SocialLoginButtons />
              </div>
            </div>

            <p className="mt-8 text-center text-[14px] text-subtle">
              Don&apos;t have an account?{' '}
              <button
                type="button"
                className="font-semibold text-gold transition-colors hover:text-gold-hover"
              >
                Register here
              </button>
            </p>
          </div>
        </div>
      }
    />
  )
}

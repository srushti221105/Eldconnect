export type UserRole =
  | 'admin'
  | 'receptionist'
  | 'caregiver'
  | 'doctor'
  | 'resident'
  | 'family'
  | 'volunteer'
  | 'donor'

export interface RoleConfig {
  id: UserRole
  label: string
  iconBg: string
  cardBg: string
  textColor: string
}

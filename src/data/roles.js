import {
  HiGift,
  HiHeart,
  HiHome,
  HiPhone,
  HiShieldCheck,
  HiUserGroup,
} from 'react-icons/hi2'
import { FaHandHoldingHeart, FaStethoscope } from 'react-icons/fa6'

export const FEATURE_BADGES = ['Trusted Care', 'Family Connected', '24/7 Support']

export const ROLES = [
  {
    id: 'admin',
    label: 'Admin',
    icon: HiShieldCheck,
    cardClass: 'bg-role-admin-card',
    iconClass: 'bg-role-admin-icon text-white',
    textClass: 'text-role-admin-text',
  },
  {
    id: 'receptionist',
    label: 'Receptionist',
    icon: HiPhone,
    cardClass: 'bg-role-receptionist-card',
    iconClass: 'bg-role-receptionist-icon text-white',
    textClass: 'text-role-receptionist-text',
  },
  {
    id: 'caregiver',
    label: 'Caregiver',
    icon: FaHandHoldingHeart,
    cardClass: 'bg-role-caregiver-card',
    iconClass: 'bg-role-caregiver-icon text-white',
    textClass: 'text-role-caregiver-text',
  },
  {
    id: 'doctor',
    label: 'Doctor',
    icon: FaStethoscope,
    cardClass: 'bg-role-doctor-card',
    iconClass: 'bg-role-doctor-icon text-white',
    textClass: 'text-role-doctor-text',
  },
  {
    id: 'resident',
    label: 'Resident',
    icon: HiHome,
    cardClass: 'bg-role-resident-card',
    iconClass: 'bg-role-resident-icon text-white',
    textClass: 'text-role-resident-text',
  },
  {
    id: 'family',
    label: 'Family Member',
    icon: HiUserGroup,
    cardClass: 'bg-role-family-card',
    iconClass: 'bg-role-family-icon text-white',
    textClass: 'text-role-family-text',
  },
  {
    id: 'volunteer',
    label: 'Volunteer',
    icon: HiHeart,
    cardClass: 'bg-role-volunteer-card',
    iconClass: 'bg-role-volunteer-icon text-white',
    textClass: 'text-role-volunteer-text',
  },
  {
    id: 'donor',
    label: 'Donor / Sponsor',
    icon: HiGift,
    cardClass: 'bg-role-donor-card',
    iconClass: 'bg-role-donor-icon text-white',
    textClass: 'text-role-donor-text',
  },
]

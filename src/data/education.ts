import neustLogo from '../assets/logos/neust.webp'
import type { Certification, Education } from './types'

export const education: Education[] = [
  {
    degree: 'Master of Science in Information Technology',
    specialization: 'Specialization in Data Science',
    institution: 'Nueva Ecija University of Science and Technology (NEUST)',
    logo: neustLogo,
    status: 'Comprehensive examination stage',
    period: '2025 – Present',
  },
  {
    degree: 'Bachelor of Science in Information Technology',
    specialization: 'Major in Database System Technology',
    institution: 'Nueva Ecija University of Science and Technology (NEUST)',
    logo: neustLogo,
    status: 'Graduated',
    period: 'Jun 2018 – Jul 2022',
    details: ['Capstone project: NEUST Academic Portal'],
  },
]

// Add `issuer` or `year` to any entry once confirmed.
export const certifications: Certification[] = [
  { name: 'Civil Service Professional Eligibility', issuer: 'Civil Service Commission' },
  { name: 'Computer Systems Servicing NC II', issuer: 'TESDA' },
  { name: 'CodeIgniter Intermediate', issuer: 'Training / Certification' },
]

import neustLogo from '../assets/logos/neust.webp'
import philriceLogo from '../assets/logos/philrice.webp'
import type { ExperienceItem } from './types'

/** Most recent start date first. Dates and duties from the resume; the instructor role was provided separately. */
export const experience: ExperienceItem[] = [
  {
    role: 'Information Systems Researcher III',
    organization: 'DA-PhilRice',
    logo: philriceLogo,
    unit: 'Rice Data Analytics Center',
    period: 'Feb 2026 – Present',
    current: true,
    summary:
      'Manages and oversees five information systems across different operational domains, serving as the primary technical point of contact for staff and stakeholders.',
    highlights: [
      'Leads maintenance, enhancement and performance optimization of production systems.',
      'Administers the Library Management System (IDEAL) and the Soils Management System, ensuring stable operation and continued feature development.',
      'Designs and manages RESTful APIs to support system integration across platforms.',
      'Establishes database backup, recovery planning and data integrity checks.',
      'Gathers requirements directly from users and stakeholders to prioritize and implement improvements.',
    ],
    technologies: ['React', 'Node.js', 'Ant Design', 'PostgreSQL', 'Laravel'],
  },
  {
    role: 'Computer Programmer II',
    organization: 'DA-PhilRice',
    logo: philriceLogo,
    period: 'Apr 2025 – Jan 2026',
    summary: 'Built a new system from the ground up while extending the library platform.',
    highlights: [
      'Developed the Soils Management System from the ground up.',
      'Designed and optimized MySQL database structures to support system data requirements.',
      'Enhanced the Library Management System with new features based on operational needs and user feedback.',
      'Conducted system testing, debugging and performance tuning prior to deployment.',
      'Delivered user support, troubleshooting and system training to end users.',
    ],
    technologies: ['Laravel', 'Tailwind CSS', 'JavaScript', 'Node.js', 'MySQL'],
  },
  {
    role: 'Programming Instructor',
    organization: 'Nueva Ecija University of Science and Technology (NEUST)',
    kind: 'teaching',
    logo: neustLogo,
    period: 'Jan 2023 – May 2024',
    summary:
      'Taught programming as part of technical education, an important part of my professional development and the foundation for how I approach software engineering and explain technical ideas.',
    highlights: [
      'Delivered programming instruction and technical education.',
      'Taught programming concepts and fundamentals.',
      'Helped students understand software development principles.',
      'Guided students in learning practical programming skills.',
      'Developed technical communication and presentation skills.',
    ],
  },
  {
    role: 'Computer Programmer I',
    organization: 'DA-PhilRice',
    logo: philriceLogo,
    unit: 'IDEAL Programmer',
    period: 'Aug 2022 – Mar 2025',
    summary:
      'Hired as the programmer for IDEAL (Integrated Digitized Easy Access Library), the institute’s library management and digital access platform.',
    highlights: [
      'Developed the Library Management System from the ground up.',
      'Designed and implemented the system’s database architecture and core data workflows.',
      'Assisted in system deployment, configuration and ongoing maintenance.',
      'Performed bug fixes, updates and feature enhancements throughout the system’s lifecycle.',
      'Collaborated with stakeholders to improve usability and operational efficiency.',
    ],
    technologies: ['Laravel', 'Bootstrap', 'jQuery', 'MySQL'],
  },
]

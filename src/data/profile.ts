import avatar from '../assets/profile.jpg'
import portrait from '../assets/portrait.webp'
import type { Profile } from './types'

/**
 * Central profile configuration.
 * Replace every value marked TODO with your real details.
 */
export const profile: Profile = {
  name: 'Rodolfo T. Dela Cruz Jr.',
  shortName: 'Rodolfo Dela Cruz Jr.',
  initials: 'RD',
  title: 'Full-Stack Web Developer | Information Systems Researcher | AI & Data Analytics Enthusiast',
  roles: ['Full-Stack Web Developer', 'Information Systems Researcher', 'AI & Data Analytics'],
  position: 'Information Systems Researcher III',
  organization: 'Department of Agriculture – Philippine Rice Research Institute',
  organizationShort: 'DA-PhilRice',
  unit: 'Rice Data Analytics Center',
  location: 'Nueva Ecija, Philippines',

  email: 'delacruzrodolfo1999@gmail.com',
  socials: {
    linkedin: 'https://www.linkedin.com/in/rodolfo-dela-cruz-529ab1243/',
    facebook: 'https://www.facebook.com/rodolfo.dela.cruz.914200/',
    instagram: 'https://www.instagram.com/jayar_dc/',
  },

  // Resume served from /public. Replace the file to update it.
  cvFile: 'cv/Rodolfo_Dela_Cruz_Resume.pdf',

  // Images live in src/assets/. To change one, replace the file (or the import above).
  portrait, // hero photo (resized from picture.jpg)
  avatar, // small square headshot (profile.jpg)

  intro:
    "I'm a Full-Stack Web Developer and Information Systems Researcher specializing in enterprise applications, data-driven systems, and AI-assisted software solutions.",

  about: [
    'I am an Information Systems Researcher III at the Department of Agriculture – Philippine Rice Research Institute (DA-PhilRice), with more than four years of experience designing, developing, implementing and maintaining information systems. I joined in 2022 as a Computer Programmer I and progressed to my current role within the same organization. From 2023 to 2024 I also taught programming as a Programming Instructor at NEUST, which strengthened my fundamentals and my ability to explain technical concepts clearly.',
    'I own full-stack development of production systems built with Laravel, React, Node.js and PostgreSQL/MySQL, from database architecture and RESTful API design to system integration and responsive interfaces. Today I manage and maintain five information systems used by organizational offices and branch stations, including performance optimization, backup and recovery planning, and technical support for staff and stakeholders.',
    'I also build AI-assisted applications, including LLM-based chatbots and Retrieval-Augmented Generation (RAG), such as natural-language interfaces that retrieve records from institutional databases while respecting their underlying structure. I hold a BS in Information Technology (major in Database System Technology) and am completing a Master of Science in Information Technology with a specialization in Data Science.',
  ],

  focusAreas: [
    {
      title: 'Enterprise Information Systems',
      description: 'End-to-end systems for offices and branch stations, from requirements to deployment and maintenance.',
    },
    {
      title: 'Data-Driven Applications',
      description: 'Database design, data integration and dashboards that make institutional data accessible.',
    },
    {
      title: 'AI-Assisted Software',
      description: 'LLM integration, natural language to SQL, vector embeddings and semantic search.',
    },
    {
      title: 'Requirements to Software',
      description: 'Translating business and research requirements into functional, maintainable systems.',
    },
  ],
}

/** Resolves a path inside /public against the deployed base URL. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

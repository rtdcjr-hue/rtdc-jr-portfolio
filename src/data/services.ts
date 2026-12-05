import { CodeXml, FileText, MessagesSquare, Network, Rocket, Workflow } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface Service {
  title: string
  icon: LucideIcon
  description: string
  items: string[]
}

/**
 * Freelance services. Edit freely: the Services section renders from this list.
 * Each card has an "Inquire" button that opens a modal with a ready-to-copy message and contact accounts.
 */
export const services: Service[] = [
  {
    title: 'Capstone Consultation',
    icon: MessagesSquare,
    description: 'One-on-one guidance for IT and computer science students working on their capstone.',
    items: ['Title and topic evaluation', 'Scope and feature planning', 'System design review', 'Technical guidance during development'],
  },
  {
    title: 'Capstone Project Development',
    icon: CodeXml,
    description: 'Working capstone systems built on the stacks I use professionally.',
    items: ['Web-based information systems', 'Database design and setup', 'Admin panels and user modules', 'Deployment assistance'],
  },
  {
    title: 'System Diagrams',
    icon: Network,
    description: 'Clear, consistent diagrams for proposals, documentation and defenses.',
    items: ['Entity-Relationship Diagrams (ERD)', 'Data Flow Diagrams (DFD)', 'Use case and UML diagrams', 'Flowcharts and system architecture'],
  },
  {
    title: 'Documentation',
    icon: FileText,
    description: 'Technical and user documentation that explains how a system works.',
    items: ['System and technical documentation', 'User manuals and guides', 'Database and data dictionaries', 'API documentation'],
  },
  {
    title: 'Custom Information Systems',
    icon: Workflow,
    description: 'End-to-end systems for businesses, offices and organizations, from requirements to deployment.',
    items: ['Records and management systems', 'Inventory, sales and transaction systems', 'Role-based access and reporting', 'Maintenance and support'],
  },
  {
    title: 'Digital Solutions',
    icon: Rocket,
    description: 'Modern web solutions that put data and AI to work.',
    items: ['Websites and web applications', 'Data dashboards and visualization', 'AI chatbots and LLM integration', 'REST APIs and system integration'],
  },
]

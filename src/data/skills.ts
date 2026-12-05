import { BrainCircuit, Database, Monitor, Server, Wrench } from 'lucide-react'
import type { SkillGroup } from './types'

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend Development',
    icon: Monitor,
    description: 'Responsive interfaces, component libraries and data visualization.',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'jQuery', 'Ant Design', 'ECharts'],
  },
  {
    title: 'Backend Development',
    icon: Server,
    description: 'Server-side applications, business logic and APIs.',
    items: ['PHP', 'Laravel', 'CodeIgniter', 'Node.js', 'Python', 'FastAPI', 'Java', 'C#', '.NET', 'REST API Development', 'System Integration'],
  },
  {
    title: 'Database Management',
    icon: Database,
    description: 'Relational data modeling, performance and integration.',
    items: ['PostgreSQL', 'MySQL', 'Database Design', 'SQL Query Optimization', 'Data Integration', 'Backup & Recovery Planning'],
  },
  {
    title: 'AI & Data Analytics',
    icon: BrainCircuit,
    description: 'AI-assisted retrieval and analytics on institutional data.',
    items: [
      'AI-Assisted Applications',
      'LLM Integration',
      'OpenAI API',
      'Prompt Engineering',
      'Retrieval-Augmented Generation (RAG)',
      'Natural Language to SQL',
      'Vector Embeddings',
      'Semantic Search',
      'Data Analytics Dashboards',
      'Python Data Processing',
    ],
  },
  {
    title: 'Development Tools',
    icon: Wrench,
    description: 'Version control, API testing and tooling.',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vite'],
  },
]

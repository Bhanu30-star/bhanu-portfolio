import { SkillCategory } from '../types/portfolio';

export const skillsData: SkillCategory[] = [
  {
    category: 'Languages',
    iconKey: 'code',
    items: ['JavaScript', 'TypeScript', 'Python', 'C++'],
  },
  {
    category: 'Frontend',
    iconKey: 'layout',
    items: ['React.js', 'Next.js', 'HTML5', 'CSS3'],
  },
  {
    category: 'Backend',
    iconKey: 'server',
    items: ['Node.js', 'NestJS', 'REST API Development', 'TypeORM'],
  },
  {
    category: 'Databases',
    iconKey: 'database',
    items: ['SQL', 'MySQL', 'PostgreSQL'],
  },
  {
    category: 'AI / LLM',
    iconKey: 'sparkles',
    items: [
      'Gemini API',
      'LLM Integration',
      'Prompt Engineering',
      'Multi-Key API Orchestration',
    ],
  },
  {
    category: 'Authentication & Security',
    iconKey: 'shield',
    items: ['JWT', 'OAuth 2.0', 'Session-Based Authentication', 'RBAC'],
  },
  {
    category: 'Data & ML Tools',
    iconKey: 'chart',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
  },
  {
    category: 'Developer Tools',
    iconKey: 'wrench',
    items: ['Git', 'GitHub', 'Postman', 'Vercel', 'Jira', 'VS Code'],
  },
  {
    category: 'Core Computer Science',
    iconKey: 'cpu',
    items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Computer Networks'],
  },
];

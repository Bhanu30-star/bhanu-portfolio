import { ExperienceItem } from '../types/portfolio';

export const experienceData: ExperienceItem[] = [
  {
    id: 'zucol-solution',
    role: 'Full-Stack Developer',
    company: 'Zucol Solution',
    location: 'Jaipur',
    period: 'June 2026 – Present',
    product: 'BTHawk',
    logoKey: 'zucol',
    highlights: [
      'Develop and maintain production features for BTHawk, a full-stack business platform using Next.js, React.js, NestJS, TypeORM, and SQL.',
      'Design and maintain REST APIs and database workflows across sales, purchase, product, return, and e-transaction modules.',
      'Implement transaction workflows including creation, status tracking, reconciliation, and data synchronization across frontend, backend, and database layers.',
      'Develop real-time messaging workflows for receiving, rendering, and persisting messages through backend APIs while maintaining consistent application state.',
      'Troubleshoot and resolve frontend, backend, API, database, and synchronization issues in a production environment.',
    ],
    techStack: ['Next.js', 'React.js', 'NestJS', 'TypeORM', 'SQL', 'REST API'],
  },
  {
    id: 'appyzie-technologies',
    role: 'Associate Software Engineer',
    company: 'Appyzie Technologies',
    location: 'Jaipur',
    period: 'May 2025 – March 2026',
    logoKey: 'appyzie',
    highlights: [
      'Developed scalable web applications using Next.js and NestJS, building REST APIs for production frontend applications.',
      'Implemented secure authentication and authorization using JWT, OAuth 2.0, and RBAC.',
      'Integrated Gemini Flash Lite through multi-stage prompt workflows for AI-powered and LLM-based content generation.',
    ],
    techStack: ['Next.js', 'NestJS', 'JWT', 'OAuth 2.0', 'RBAC', 'Gemini Flash Lite'],
  },
];

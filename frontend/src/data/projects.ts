import { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    id: 'bthawk',
    title: 'BTHawk',
    subtitle: 'Full-Stack Business Management Platform',
    liveUrl: 'https://app.bthawk.com',
    imageKey: 'bthawk',
    category: 'Full-Stack / Production',
    shortDescription:
      'End-to-end business workflows across sales, purchase, return, product, e-transaction reconciliation, and dynamic PDF generation.',
    highlights: [
      'Developed end-to-end business workflows using Next.js, React.js, NestJS, TypeORM, and SQL across sales, purchase, return, product, and transaction modules.',
      'Engineered the e-transaction module covering transaction creation, status updates, and reconciliation against sales and purchase records.',
      'Developed backend APIs and resolved cross-stack integration issues involving frontend, backend, database queries, and data synchronization.',
      'Implemented dynamic PDF generation with backend data binding, dynamic tables, responsive layouts, and content-overflow handling.',
    ],
    techStack: ['Next.js', 'React.js', 'NestJS', 'TypeORM', 'SQL', 'Dynamic PDF'],
  },
  {
    id: 'skillar-ai',
    title: 'Skillar.ai',
    subtitle: 'AI Learning Platform',
    liveUrl: 'https://skillar.ai',
    imageKey: 'skillar',
    category: 'AI / Full-Stack',
    shortDescription:
      'AI learning platform generating personalized learning roadmaps, multilingual summaries, flashcards, and chatbot responses.',
    highlights: [
      'Built and deployed an AI learning platform that generates personalized learning roadmaps based on user proficiency and available learning time.',
      'Integrated Gemini Flash Lite for multilingual summaries, flashcards, chatbot responses, and AI-generated learning content.',
      'Implemented multi-key Gemini API orchestration with round-robin load balancing to distribute concurrent LLM requests.',
    ],
    techStack: [
      'Next.js',
      'React.js',
      'NestJS',
      'Gemini Flash Lite',
      'Multi-Key Orchestration',
      'LLM',
    ],
  },
];

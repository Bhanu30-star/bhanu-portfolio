import { AchievementItem, EducationItem } from '../types/portfolio';

export const educationData: EducationItem[] = [
  {
    id: 'btech-cs',
    degree: 'B.Tech in Computer Science',
    institution: 'Poornima College of Engineering',
    location: 'Jaipur',
    period: '2021 – 2025',
    score: 'CGPA: 8.99',
  },
  {
    id: 'class-xii',
    degree: 'Class XII (RBSE)',
    institution: 'Shanti School',
    location: 'Bayana',
    period: '2020 – 2021',
    score: 'Percentage: 93.60%',
  },
];

export const achievementsData: AchievementItem[] = [
  {
    id: 'dsa-200',
    title: '200+ DSA Problems Solved',
    detail:
      'Solved 200+ Data Structures and Algorithms problems each on LeetCode and GeeksforGeeks.',
  },
  {
    id: 'dsa-cert',
    title: 'Data Structures and Algorithms Certification',
    detail: 'Issued by Poornima College of Engineering, Jaipur.',
  },
];

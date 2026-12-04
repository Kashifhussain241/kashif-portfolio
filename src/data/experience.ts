export interface ExperienceEntry {
  id: string;
  organization: string;
  website?: string;
  role: string;
  duration: string;
  technologies: string[];
  description: string;
  responsibilities: string[];
}

export const experiences: ExperienceEntry[] = [
  {
    id: 'evaluation-software-house',
    organization: 'Evaluation Software House',
    role: 'Web Developer Intern',
    duration: '8 weeks',
    technologies: ['React.js', 'JavaScript', 'Bootstrap', 'MySQL'],
    description:
      'Completed a university internship focused on web development tasks and frontend implementation.',
    responsibilities: [
      'Implemented responsive frontend components using React.js, JavaScript, and Bootstrap.',
      'Assisted with web development tasks and MySQL-backed application workflows.',
    ],
  },
  {
    id: 'technology-junction',
    organization: 'Technology Junction',
    role: '[ADD VERIFIED DESIGNATION]',
    duration: '[ADD VERIFIED DATES]',
    technologies: ['React', '.NET', 'SQL Server'],
    description:
      'Administrative application and business software development.',
    responsibilities: [
      'Developed administrative interfaces and business application features.',
      'Integrated frontend workflows with .NET APIs and SQL Server where applicable.',
    ],
  },
  {
    id: 'niaz-support',
    organization: 'Niaz Support',
    website: 'https://niazsupport.org/',
    role: 'IT Expert',
    duration: '[ADD VERIFIED DATES]',
    technologies: [],
    description: 'IT Expert role at Niaz Support.',
    responsibilities: ['[ADD VERIFIED RESPONSIBILITIES]'],
  },
];


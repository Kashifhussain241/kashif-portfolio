import { personalInfo } from './personalInfo';

export interface ResourceItem {
  label: string;
  description: string;
  url: string;
  isPlaceholder?: boolean;
}

export const resources: ResourceItem[] = [
  {
    label: 'Curriculum Vitae (PDF)',
    description: 'Downloadable resume for Kashif Hussain',
    url: personalInfo.resumeUrl,
    isPlaceholder: personalInfo.resumeUrl.startsWith('[ADD'),
  },
  {
    label: 'GitHub Profile',
    description: 'Public repositories and contribution history',
    url: personalInfo.github,
  },
  {
    label: 'LinkedIn Profile',
    description: 'Professional profile and network',
    url: personalInfo.linkedin,
  },
  {
    label: 'ASP.NET Core Documentation',
    description: 'Official Microsoft Learn reference for .NET web APIs',
    url: 'https://learn.microsoft.com/en-us/aspnet/core/',
  },
  {
    label: 'React Documentation',
    description: 'Official React reference and hooks guide',
    url: 'https://react.dev/',
  },
];


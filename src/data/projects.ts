import drovbyImage from '../assets/images/drovby.png';
import tjsportImage from '../assets/images/tjsport.png';

export interface ProjectEntry {
  id: string;
  number: string;
  title: string;
  status: string;
  technologies: string[];
  overview: string;
  objective: string;
  features: string[];
  personalContribution: string;
  architecture: string;
  challenge: string;
  solution: string;
  repoUrl?: string;
  liveUrl?: string;
  image?: string;
}

export const projects: ProjectEntry[] = [
  {
    id: 'driverdoc-admin-dashboard',
    number: '01',
    title: 'DriverDoc Admin Dashboard',
    status: 'Verified Project',
    technologies: ['React 19', 'TypeScript', 'ASP.NET Core', 'SQL Server', 'REST APIs'],
    overview:
      'Administrative dashboard for managing drivers, vehicles, maintenance schedules, mechanics, gas stations, and operational reporting.',
    objective:
      'Provide a centralized, role-aware web interface for fleet and maintenance administration backed by ASP.NET Core REST APIs and SQL Server.',
    features: [
      'Authentication and role-based access workflows',
      'User and vehicle management',
      'Maintenance management',
      'Mechanics and gas stations directory',
      'Reporting and administrative dashboards',
      'Frontend REST API integration',
    ],
    personalContribution:
      'Built React 19 + TypeScript dashboard views, integrated ASP.NET Core REST API endpoints, and connected CRUD and reporting workflows.',
    architecture:
      'React 19 + TypeScript SPA consuming ASP.NET Core REST APIs connected to a SQL Server database.',
    challenge:
      'Coordinating multiple interconnected administrative modules (vehicles, maintenance, mechanics, gas stations) with consistent state and validation.',
    solution:
      'Structured modular feature views with typed TypeScript API contracts and unified form/table patterns.',
    image: drovbyImage,
  },
  {
    id: 'tj-sports-complex',
    number: '02',
    title: 'TJ Sports Complex',
    status: 'Verified Project',
    technologies: ['React', '.NET 8', 'SQL Server', 'Tailwind CSS'],
    overview:
      'Sports complex management platform supporting tournaments, team registrations, membership plans, bookings, and payments.',
    objective:
      'Streamline sports facility operations, tournament scheduling, and member/team administration in a single web application.',
    features: [
      'Tournament management',
      'Team registration',
      'Membership plans',
      'Booking and payment workflows',
      'Administrative dashboards',
    ],
    personalContribution:
      'Implemented responsive React + Tailwind CSS interfaces and integrated .NET 8 backend workflows with SQL Server.',
    architecture:
      'React + Tailwind CSS frontend paired with .NET 8 APIs and SQL Server persistence.',
    challenge:
      'Handling multi-step booking, membership, and tournament registration workflows cleanly for administrators.',
    solution:
      'Designed clear administrative dashboards with structured status tracking and validation.',
    image: tjsportImage,
  },
  {
    id: 'personal-developer-portfolio',
    number: '03',
    title: 'Personal Developer Portfolio',
    status: 'Active Project',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    overview:
      'Minimal, editorial developer workspace portfolio featuring a warm cream canvas, full-viewport grid, dotted hero matrix, and interactive sections.',
    objective:
      'Present engineering skills, verified experience, real GitHub activity, and detailed project breakdowns in a fast, accessible interface.',
    features: [
      'Sticky header with live local clock, date, and theme toggle',
      'Dotted hero matrix and subtle particle background',
      'Technology logo wall and live GitHub contribution heatmap',
      'Expandable experience and project detail accordions',
      'Interactive developer playground and contact form',
    ],
    personalContribution:
      'Designed and implemented the complete frontend architecture, design tokens, responsive layout, and interactive components.',
    architecture:
      'Vite + React + TypeScript SPA with CSS custom-property theming and modular section/component structure.',
    challenge:
      'Balancing a technical grid-and-monospace aesthetic with full responsiveness from 320px mobile to 1920px desktop.',
    solution:
      'Used a centered 768px content column over a full-viewport CSS grid with container-scoped horizontal scrolling where needed.',
    repoUrl: 'https://github.com/Kashifhussain241',
  },
];


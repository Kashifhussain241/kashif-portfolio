import {
  siBootstrap,
  siCss,
  siDotnet,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMysql,
  siNodedotjs,
  siPostman,
  siReact,
  siSwagger,
  siTailwindcss,
  siTypescript,
} from 'simple-icons';

export interface SkillItem {
  name: string;
  svgPath?: string;
  badge?: string;
  brandColor: string;
  description: string;
}

export type CategoryIconKey = 'frontend' | 'backend' | 'database' | 'tools' | 'design';

export interface SkillGroup {
  index: string;
  category: string;
  icon: CategoryIconKey;
  description: string;
  spanWide?: boolean;
  items: SkillItem[];
}

export const skillGroups: SkillGroup[] = [
  {
    index: '01',
    category: 'Frontend',
    icon: 'frontend',
    description: 'Responsive interfaces, component architecture, and modern styling.',
    spanWide: true,
    items: [
      {
        name: 'HTML5',
        svgPath: siHtml5.path,
        brandColor: `#${siHtml5.hex}`,
        description: 'Semantic markup and accessible document structure.',
      },
      {
        name: 'CSS3',
        svgPath: siCss.path,
        brandColor: `#${siCss.hex}`,
        description: 'Grid, Flexbox, custom properties, and responsive layouts.',
      },
      {
        name: 'JavaScript',
        svgPath: siJavascript.path,
        brandColor: '#D4A017',
        description: 'ES6+ interactive logic, async workflows, and DOM APIs.',
      },
      {
        name: 'TypeScript',
        svgPath: siTypescript.path,
        brandColor: `#${siTypescript.hex}`,
        description: 'Type-safe frontend state, API contracts, and components.',
      },
      {
        name: 'React',
        svgPath: siReact.path,
        brandColor: '#0EA5E9',
        description: 'Hooks, modular UI architecture, and SPA development.',
      },
      {
        name: 'Bootstrap',
        svgPath: siBootstrap.path,
        brandColor: `#${siBootstrap.hex}`,
        description: 'Rapid responsive layouts and component scaffolding.',
      },
      {
        name: 'Tailwind CSS',
        svgPath: siTailwindcss.path,
        brandColor: '#0284C7',
        description: 'Utility-first styling and consistent design systems.',
      },
    ],
  },
  {
    index: '02',
    category: 'Backend',
    icon: 'backend',
    description: 'RESTful APIs, business logic, and authentication workflows.',
    items: [
      {
        name: 'C#',
        badge: 'C#',
        brandColor: '#512BD4',
        description: 'Object-oriented backend services and application logic.',
      },
      {
        name: 'ASP.NET Core',
        svgPath: siDotnet.path,
        brandColor: `#${siDotnet.hex}`,
        description: 'Scalable web APIs, middleware, and server architecture.',
      },
      {
        name: 'Node.js',
        svgPath: siNodedotjs.path,
        brandColor: `#${siNodedotjs.hex}`,
        description: 'JavaScript runtime for backend services and tooling.',
      },
      {
        name: 'Express.js',
        svgPath: siExpress.path,
        brandColor: '#404040',
        description: 'Lightweight REST routing and middleware pipelines.',
      },
      {
        name: 'REST APIs',
        badge: 'API',
        brandColor: '#237A50',
        description: 'Structured HTTP endpoints, validation, and JSON contracts.',
      },
      {
        name: 'Entity Framework Core',
        badge: 'EF',
        brandColor: '#512BD4',
        description: 'ORM data modeling, migrations, and LINQ queries.',
      },
    ],
  },
  {
    index: '03',
    category: 'Database',
    icon: 'database',
    description: 'Relational schema design, queries, and reliable data persistence.',
    items: [
      {
        name: 'SQL Server',
        badge: 'SQL',
        brandColor: '#CC2927',
        description: 'Relational databases, stored procedures, and reporting.',
      },
      {
        name: 'MySQL',
        svgPath: siMysql.path,
        brandColor: `#${siMysql.hex}`,
        description: 'Structured relational storage and query optimization.',
      },
    ],
  },
  {
    index: '04',
    category: 'Tools',
    icon: 'tools',
    description: 'Version control, API testing, documentation, and IDEs.',
    spanWide: true,
    items: [
      {
        name: 'Git',
        svgPath: siGit.path,
        brandColor: `#${siGit.hex}`,
        description: 'Branching, version history, and collaborative workflows.',
      },
      {
        name: 'GitHub',
        svgPath: siGithub.path,
        brandColor: '#24292F',
        description: 'Remote repositories, pull requests, and code hosting.',
      },
      {
        name: 'Visual Studio',
        badge: 'VS',
        brandColor: '#5C2D91',
        description: '.NET and C# development, debugging, and solution management.',
      },
      {
        name: 'VS Code',
        badge: 'VSC',
        brandColor: '#007ACC',
        description: 'Primary editor for React, TypeScript, and web workflows.',
      },
      {
        name: 'Postman',
        svgPath: siPostman.path,
        brandColor: `#${siPostman.hex}`,
        description: 'API endpoint testing, collections, and environment checks.',
      },
      {
        name: 'Swagger',
        svgPath: siSwagger.path,
        brandColor: '#6B9E1F',
        description: 'OpenAPI specification and interactive API documentation.',
      },
      {
        name: 'Figma',
        svgPath: siFigma.path,
        brandColor: `#${siFigma.hex}`,
        description: 'UI wireframes, layout inspection, and design handoff.',
      },
    ],
  },
  {
    index: '05',
    category: 'Design',
    icon: 'design',
    description: 'Visual assets, graphics, and media editing.',
    items: [
      {
        name: 'Photoshop',
        badge: 'Ps',
        brandColor: '#31A8FF',
        description: 'Image editing, asset preparation, and visual adjustments.',
      },
      {
        name: 'Premiere Pro',
        badge: 'Pr',
        brandColor: '#9999FF',
        description: 'Video editing and media production workflows.',
      },
      {
        name: 'Canva',
        badge: 'Cn',
        brandColor: '#00C4CC',
        description: 'Quick visual graphics and presentation layouts.',
      },
    ],
  },
];

export interface ProfileDetail {
  index: string;
  label: string;
  value: string;
}

export interface CoreFocusCapability {
  index: string;
  title: string;
  description: string;
}

export const personalInfo = {
  name: 'Kashif Hussain',
  title: 'Full-Stack Software Engineer',
  location: 'Islamabad / Rawalpindi, Pakistan',
  education: 'BS Software Engineering, Iqra University, Islamabad',
  lastUpdated: 'Nov 2026',
  github: 'https://github.com/Kashifhussain241',
  githubUsername: 'Kashifhussain241',
  linkedin: 'https://www.linkedin.com/in/kashif-hussain-8b131a299/',
  linkedinDisplayName: 'Kashif Hussain',
  email: 'kashifdeg9900@gmail.com',
  whatsapp: 'https://wa.me/923348972838',
  resumeUrl: '/Kashif-Hussain-CV.pdf',
  aboutParagraphs: [
    "I'm Kashif Hussain, a Software Engineering graduate and Full-Stack Developer based in Pakistan. I enjoy designing and developing modern web applications, building scalable backend APIs, and connecting frontend applications with reliable database systems.",
    'My technical experience includes React.js, JavaScript, TypeScript, C#, ASP.NET Core, SQL Server, and MySQL. I focus on practical software engineering, clean architecture, responsive interfaces, and maintainable application development.',
  ],
  profileDetails: [
    {
      index: '01',
      label: 'EDUCATION',
      value: 'BS Software Engineering',
    },
    {
      index: '02',
      label: 'LOCATION',
      value: 'Islamabad / Rawalpindi, Pakistan',
    },
    {
      index: '03',
      label: 'PRIMARY STACK',
      value: 'React.js · TypeScript · JavaScript · ASP.NET Core · SQL Server',
    },
    {
      index: '04',
      label: 'PROFESSIONAL FOCUS',
      value: 'Full-Stack Software Development',
    },
  ] as ProfileDetail[],
  coreFocusCapabilities: [
    {
      index: '01',
      title: 'Frontend Development',
      description:
        'Building responsive and interactive web applications using React.js, JavaScript, and TypeScript.',
    },
    {
      index: '02',
      title: 'Backend Engineering',
      description:
        'Developing RESTful APIs, application logic, and backend services using C# and ASP.NET Core.',
    },
    {
      index: '03',
      title: 'Database Engineering',
      description:
        'Designing relational databases, writing SQL queries, and integrating SQL Server and MySQL.',
    },
    {
      index: '04',
      title: 'Full-Stack Applications',
      description:
        'Connecting frontend applications with backend services and reliable database systems.',
    },
    {
      index: '05',
      title: 'Authentication & Security',
      description:
        'Implementing authentication, authorization, and secure application workflows.',
    },
    {
      index: '06',
      title: 'Business Applications',
      description:
        'Developing administrative dashboards, CRUD functionality, and reporting systems.',
    },
  ] as CoreFocusCapability[],
} as const;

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
}

export interface SkillGroup {
  category: string;
  items: SkillItem[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend',
    items: [
      { name: 'HTML5', svgPath: siHtml5.path },
      { name: 'CSS3', svgPath: siCss.path },
      { name: 'JavaScript', svgPath: siJavascript.path },
      { name: 'TypeScript', svgPath: siTypescript.path },
      { name: 'React', svgPath: siReact.path },
      { name: 'Bootstrap', svgPath: siBootstrap.path },
      { name: 'Tailwind CSS', svgPath: siTailwindcss.path },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'C#', badge: 'C#' },
      { name: 'ASP.NET Core', svgPath: siDotnet.path },
      { name: 'Node.js', svgPath: siNodedotjs.path },
      { name: 'Express.js', svgPath: siExpress.path },
      { name: 'REST APIs', badge: 'API' },
      { name: 'Entity Framework Core', badge: 'EF' },
    ],
  },
  {
    category: 'Database',
    items: [
      { name: 'SQL Server', badge: 'SQL' },
      { name: 'MySQL', svgPath: siMysql.path },
    ],
  },
  {
    category: 'Tools',
    items: [
      { name: 'Git', svgPath: siGit.path },
      { name: 'GitHub', svgPath: siGithub.path },
      { name: 'Visual Studio', badge: 'VS' },
      { name: 'VS Code', badge: 'VSC' },
      { name: 'Postman', svgPath: siPostman.path },
      { name: 'Swagger', svgPath: siSwagger.path },
      { name: 'Figma', svgPath: siFigma.path },
    ],
  },
  {
    category: 'Design',
    items: [
      { name: 'Photoshop', badge: 'Ps' },
      { name: 'Premiere Pro', badge: 'Pr' },
      { name: 'Canva', badge: 'Cn' },
    ],
  },
];

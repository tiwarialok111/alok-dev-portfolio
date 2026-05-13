import { FaReact, FaHtml5, FaCss3Alt, FaNodeJs, FaGitAlt, FaGithub } from 'react-icons/fa';
import { SiJavascript, SiTailwindcss, SiExpress, SiMongodb, SiPostman, SiMysql } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

export const skillsData = {
  frontend: [
    { name: 'React.js', icon: FaReact, color: 'text-blue-400' },
    { name: 'JavaScript', icon: SiJavascript, color: 'text-yellow-400' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-cyan-400' },
    { name: 'HTML5', icon: FaHtml5, color: 'text-orange-500' },
    { name: 'CSS3', icon: FaCss3Alt, color: 'text-blue-500' },
  ],
  backend: [
    { name: 'Node.js', icon: FaNodeJs, color: 'text-green-500' },
    { name: 'Express.js', icon: SiExpress, color: 'text-gray-300' },
  ],
  database: [
    { name: 'MongoDB', icon: SiMongodb, color: 'text-green-500' },
    { name: 'SQL', icon: SiMysql, color: 'text-blue-400' },
  ],
  tools: [
    { name: 'Git', icon: FaGitAlt, color: 'text-orange-500' },
    { name: 'GitHub', icon: FaGithub, color: 'text-white' },
    { name: 'VS Code', icon: VscVscode, color: 'text-blue-500' },
    { name: 'Postman', icon: SiPostman, color: 'text-orange-400' },
  ]
};

export const projectsData = [
  {
    id: 1,
    title: 'Resume Analyzer',
    description: 'AI-powered resume analysis platform for improving resumes.',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'AI API'],
    github: 'https://github.com/alok-tiwari/resume-analyzer',
    demo: 'https://resume-analyzer-demo.vercel.app'
  },
  {
    id: 2,
    title: 'Civic Issue Reporting System',
    description: 'Platform for reporting civic problems like garbage, road damage, and water leakage.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
    techStack: ['React', 'Tailwind', 'MongoDB', 'Express', 'Node.js'],
    github: 'https://github.com/alok-tiwari/civic-issue-reporter',
    demo: 'https://civic-issue-demo.vercel.app'
  }
];

export const educationData = [
  {
    id: 1,
    degree: 'B.Tech in Computer Science Engineering',
    institution: 'Parul University',
    duration: 'Current Year: 3rd Year',
    description: 'Focusing on full-stack development, data structures, and software engineering principles.'
  }
];

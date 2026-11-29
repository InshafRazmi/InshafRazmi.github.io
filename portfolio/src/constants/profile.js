import { SITE } from './site';
export const profile = {
  name: 'Inshaf Razmi', firstName: 'Inshaf', initials: 'IR',
  photo: '/images/wallpapers/inshaf-blue.svg', avatar: '/images/inshaf-avatar.png',
  role: 'Full-Stack Developer', title: 'Full-Stack Developer · Founder, Razar Technologies',
  headline: 'Turning real problems into software people can use.',
  location: 'Colombo, Sri Lanka', timezone: 'Asia/Colombo', email: 'razmiinshaf@gmail.com',
  website: SITE, host: new URL(SITE).host,
  resumeUrl: '/files/Inshaf_Razmi_Resume.pdf',
  availability: 'Open to remote junior roles, paid internships & freelance work',
  summary: [
    'I’m a full-stack developer based in Sri Lanka and the founder of Razar Technologies. I build practical web and desktop applications with React, TypeScript, Node.js, and databases that fit the job.',
    'My most significant project is Armstrong Fitness, a gym management system built for online and offline use. I’m also building EduVora, an AI-assisted learning platform, and EcoDrop, a desktop file-sharing prototype, while studying Health Information and Communication Technology at Gampaha Wickramarachchi University.',
  ],
};
export const profileFa = {};
export const socials = [
  { id: 'github', label: 'GitHub', handle: '@InshafRazmi', href: 'https://github.com/InshafRazmi' },
  { id: 'linkedin', label: 'LinkedIn', handle: 'Inshaf Razmi', href: 'https://www.linkedin.com/in/inshaf-razmi-a20080374/' },
  { id: 'email', label: 'Email', handle: profile.email, href: 'mailto:' + profile.email },
];
export const skills = [
  { category: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Vite', 'Tailwind CSS'] },
  { category: 'Backend', items: ['Node.js', 'Express.js', 'Fastify', 'REST APIs', 'JWT authentication'] },
  { category: 'Databases', items: ['PostgreSQL', 'SQLite', 'MongoDB', 'Supabase'] },
  { category: 'Desktop & tools', items: ['Tauri', 'Rust', 'Git', 'GitHub', 'Linux'] },
  { category: 'Currently exploring', items: ['Rust', 'PostgreSQL', 'AI integrations', 'Offline synchronization'] },
];
export const skillCategoriesFa = {};
export const ventures = [
  { id: 'razar', role: 'Founder & Developer', name: 'Razar Technologies', what: 'Independent software development', text: 'Building practical software for clients, from requirements and interface design to implementation, testing, and delivery.' },
  { id: 'university', role: 'Undergraduate', name: 'Gampaha Wickramarachchi University', what: 'B.HICT · Department of Technology', text: 'Studying Health Information and Communication Technology, with an interest in connecting healthcare needs with useful software.' },
  { id: 'zerox', role: 'Graphic Designer', name: 'Zerox Pvt. Ltd.', what: '2022–2023', text: 'Worked on print and graphic design, developing the visual skills I now bring to application interfaces.' },
];
export const venturesFa = {};
export const funFacts = [
  'I like building software that solves a concrete problem for a real person or business.',
  'Working on Armstrong Fitness taught me how much reliability matters when an internet connection drops.',
  'I’m improving my Rust and PostgreSQL skills alongside my full-stack work.',
  'My background in graphic design helps me think about both the interface and the system behind it.',
  'I’m interested in healthcare technology and tools that make learning easier.',
];
export const funFactsFa = funFacts;

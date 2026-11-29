export { SITE } from './site';
export const projectCategories = [{ id: 'all', label: 'All projects' }, { id: 'desktop', label: 'Desktop' }, { id: 'web', label: 'Web & AI' }];
export const projects = [
  {
    id: 'armstrong', slug: 'armstrong', repo: 'ArmStrong-Fitness', title: 'Armstrong Fitness',
    icon: '/images/projects/armstrong-icon.svg', accent: '#f5a800',
    tagline: 'A gym’s daily operations. Online and offline.',
    summary: 'A delivered membership and attendance system for Armstrong Fitness in Matale, built around an offline-first Windows desktop workflow.',
    description: [
      'Armstrong Fitness brings member records, memberships, renewals, NFC attendance, and payments into one gym management system. I took the project from requirements through implementation and delivery for a real gym in Matale.',
      'The React and TypeScript interface runs inside Tauri, with Rust and SQLite supporting local operations. A Fastify API and Supabase PostgreSQL provide the backend architecture for synchronization. Local writes keep the front desk working when the network is unavailable.',
      'The key engineering challenge was making attendance and renewal data reliable across online and offline use. I worked on pending operations, duplicate protection, and validation with Rust/SQLite and mock-server tests.',
      'The accompanying visual is a project showcase illustration; the displayed figures are demonstration data.',
    ],
    highlights: [
      'Member registration, membership plans, renewals, and payment workflows.',
      'NFC card attendance with protection against repeated scans.',
      'Local SQLite storage for an offline-first desktop experience.',
      'Fastify and Supabase PostgreSQL backend for the synchronization architecture.',
      'Automated validation of local data operations and synchronization workflows.',
    ],
    kind: 'Desktop · Client project', category: 'desktop', year: '2026', status: 'Delivered',
    stack: ['React', 'TypeScript', 'Tauri', 'Rust', 'SQLite', 'Fastify', 'Supabase'],
    tags: ['Offline-first', 'NFC', 'Gym management'], platforms: 'Windows · Web', language: 'TypeScript · Rust',
    thumbnail: '/images/projects/armstrong-showcase.webp', shot: '/images/projects/armstrong-showcase.webp',
    screenshots: ['/images/projects/armstrong-showcase.webp'], page: '/#/projects/armstrong',
    links: [{ label: 'View repository', kind: 'source', href: 'https://github.com/InshafRazmi/ArmStrong-Fitness' }],
  },
  {
    id: 'eduvora', slug: 'eduvora', repo: 'EduVora', title: 'EduVora',
    icon: '/images/projects/eduvora-icon.svg', accent: '#69a7ff',
    tagline: 'From lecture PDFs to a clearer study session.',
    summary: 'An AI-assisted MERN study platform that turns uploaded lecture PDFs into summaries and quizzes. In development.',
    description: [
      'EduVora is my ongoing project for making lecture materials easier to revise. The core workflow starts with an uploaded PDF and uses an AI API to create a summary and multiple-choice questions.',
      'I built Express endpoints, MongoDB models, JWT authentication, and the relationship between uploaded materials and saved quizzes. The React frontend is being developed alongside the backend.',
      'PDF export, voice questions, and a university LMS integration are future ideas. They are not presented here as completed features.',
      'The project artwork illustrates the study workflow and is not a screenshot of the current interface.',
    ],
    highlights: [
      'PDF upload and AI-assisted summary generation.',
      'Multiple-choice quiz generation with saved material–quiz relationships.',
      'JWT registration and login workflows.',
      'MongoDB models and Express REST endpoints.',
      'Ongoing React frontend development.',
    ],
    kind: 'Web · Personal project', category: 'web', year: '2026', status: 'In development',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Groq API'],
    tags: ['Education', 'AI', 'MERN'], platforms: 'Web', language: 'JavaScript',
    thumbnail: '/images/projects/eduvora-cover.svg', shot: '/images/projects/eduvora-cover.svg',
    screenshots: ['/images/projects/eduvora-cover.svg'], page: '/#/projects/eduvora',
    links: [{ label: 'View repository', kind: 'source', href: 'https://github.com/InshafRazmi/EduVora' }],
  },

  {
    id: 'ecodrop', slug: 'ecodrop', repo: 'Eco-Share', title: 'EcoDrop',
    icon: '/images/projects/ecodrop-logo.svg', accent: '#19d5b2',
    tagline: 'Bringing iPhone and Linux a little closer.',
    summary: 'An experimental desktop sharing project with verified native iPhone-to-Linux AirDrop receiving, explicit approval, and transfer receipts.',
    description: [
      'EcoDrop is the desktop application within my EcoShare project at Razar Technologies. It explores a practical way to receive files from an iPhone on Linux through the phone’s native AirDrop sharing flow.',
      'The project combines a React and TypeScript interface with a Tauri/Rust desktop shell, Python integration tools, and native protocol research. The interface includes recipient discovery, incoming Accept/Decline controls, progress, cancellation, receipt history, and recovery settings.',
      'Native iPhone-to-Linux receiving has been verified on the project’s tested hardware pair, including saved-file size and SHA-256 checks. The interface is connected to the receiving backend; additional end-to-end desktop transfer validation remains in progress.',
      'EcoDrop remains a prototype. Outgoing AirDrop has a certificate-related limitation, broader Windows and Wi-Fi hardware support is experimental, and universal device compatibility is a future goal.',
    ],
    highlights: [
      'Native iPhone-to-Linux AirDrop receiving demonstrated on the tested hardware pair.',
      'Explicit incoming approval with progress, cancellation, and transfer history.',
      'Saved-file integrity validation using SHA-256 receipts.',
      'React/TypeScript desktop interface with Tauri and Rust integration.',
      'Research into device discovery, Wi-Fi adapters, and network recovery.',
    ],
    kind: 'Desktop · Systems prototype', category: 'desktop', year: '2026', status: 'Prototype',
    stack: ['React', 'TypeScript', 'Tauri', 'Rust', 'Python', 'AWDL / AirDrop'],
    tags: ['File sharing', 'Interoperability', 'Systems'], platforms: 'Linux · iPhone receiving', language: 'TypeScript · Rust · Python',
    thumbnail: '/images/projects/ecodrop-cover.svg', shot: '/images/projects/ecodrop-cover.svg',
    screenshots: ['/images/projects/ecodrop-cover.svg'], page: '/#/projects/ecodrop',
    links: [{ label: 'View repository', kind: 'source', href: 'https://github.com/InshafRazmi/Eco-Share' }],
  },

];
export const archive = [];
export const trashedProjects = [];
export const getProject = id => projects.find(p => p.id === id);

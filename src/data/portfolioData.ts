import type {
  AchievementItem,
  CertificateItem,
  CommandActionItem,
  CommunityHighlight,
  ConceptProjectItem,
  LeadershipRoleItem,
  ProjectItem,
  SkillClusterItem,
  StudySessionTask,
  TechItem,
} from '../utils/portfolioLogic';

export const PROFILE = {
  name: 'Archita Jain',
  roleLine: 'B.Tech CSE (IoT) · SATI Vidisha · Class of 2030 · GDG Core Member',
  tagline: 'Full-Stack Web Apps · AI/ML, Data Science & IoT Systems',
  bioLead:
    'B.Tech CSE (IoT) undergraduate at Samrat Ashok Technological Institute (SATI), Vidisha (Class of 2030). Specializing in rapid prototyping, AI-assisted application development, full-stack React & Supabase web engineering, and active community leadership across Google Developer Groups (GDG) and the National Digital Library of India (NDLI) Club.',
  email: 'architajain902@gmail.com',
  location: 'Vidisha, Madhya Pradesh',
  institution: 'Samrat Ashok Technological Institute (SATI), Vidisha',
  degree: 'B.Tech CSE (IoT) · Class of 2030',
  githubUrl: 'https://github.com/architajain902-hope',
  linkedinUrl: 'https://www.linkedin.com/in/archita-jain902',
  heroImage: '/src/assets/images/hero_dev_workspace_1796229006076.jpg',
};

export const HERO_HIGHLIGHTS = [
  {
    label: 'Degree',
    value: 'B.Tech CSE (IoT)',
    detail: 'SATI Vidisha · Class of 2030',
  },
  {
    label: 'Community',
    value: 'GDG & NDLI Club',
    detail: 'Official Core & Active Member',
  },
  {
    label: 'Hackathons',
    value: '7th NASA · 3rd AI Workshop',
    detail: 'Rapid Prototyping & Pitching',
  },
  {
    label: 'Focus Area',
    value: 'Web · AI/ML · IoT',
    detail: 'Data Science & Full-Stack',
  },
];

export const HERO_FOCUS_MODES = [
  {
    id: 'web',
    label: 'Full-Stack Web',
    title: 'Responsive React SPAs & Full-Stack Web Apps',
    detail:
      'Modular interfaces built with React, Vite, and Supabase PostgreSQL schemas.',
  },
  {
    id: 'genai',
    label: 'AI/ML & Data Science',
    title: 'AI-Assisted App Development & Geospatial Systems',
    detail:
      'Rapid prototyping with Google AI Studio, Gemini, Prompt Engineering, and Python + Folium geospatial modeling.',
  },
  {
    id: 'community',
    label: 'GDG & NDLI Leadership',
    title: 'Campus Builder & Organizer at SATI Vidisha',
    detail:
      'Organizing technical workshops with GDG, championing digital literacy with NDLI Club, and shipping in 24-hour sprints.',
  },
];

export const COMMUNITY_HIGHLIGHTS: CommunityHighlight[] = [
  {
    id: 'gdgoc',
    organization: 'Google Developer Groups (GDG)',
    role: 'Official Core Member · SATI Vidisha',
    timeframe: '2026 — Present',
    focusArea: 'Technical Workshops & Developer Events',
    summary:
      'Organizing technical workshops, developer events, and peer-learning sessions focused on full-stack web engineering, Git workflows, and AI-assisted rapid prototyping.',
    takeaways: [
      'Organizing hands-on developer workshops including Build With AI Workshop & Build Your Fest (Stall Edition)',
      'Co-facilitating React, Git/GitHub, and Google AI Studio onboarding sessions for campus peers',
      'Fostering AI-assisted application development and rapid prototyping culture at SATI Vidisha',
    ],
  },
  {
    id: 'ndli',
    organization: 'NDLI Club · SATI',
    role: 'Active Student Member · National Digital Library of India',
    timeframe: '2026 — Present',
    focusArea: 'Digital Literacy & Knowledge Initiatives',
    summary:
      'Promoting digital literacy and knowledge-driven campus initiatives while connecting engineering cohorts with curated technical learning resources.',
    takeaways: [
      'Advancing digital literacy and structured peer reading circles across departments',
      'Organizing knowledge-sharing initiatives alongside B.Tech CSE (IoT) coursework',
      'Strengthening research communication, essay writing, and technical presentation skills',
    ],
  },
  {
    id: 'sih',
    organization: 'Smart India Hackathon & Build With AI',
    role: '3rd Place Winner (Build With AI) · SIH Participant',
    timeframe: '2026',
    focusArea: 'Rapid Prototyping & AI/ML Systems',
    summary:
      'Won 3rd Place at the Build With AI Workshop for building and pitching Study Tracker, and designed the LandSafe NER AI landslide early-warning concept for Smart India Hackathon.',
    takeaways: [
      'Built & pitched Study Tracker (React, Vite, Supabase) to earn 3rd Place at Build With AI Workshop',
      'Architected LandSafe NER using Python & Folium for Northeast India landslide risk monitoring',
      'Practiced high-velocity product scoping, geospatial visualization, and live technical pitching',
    ],
  },
  {
    id: 'nasa',
    organization: 'NASA Space Apps Challenge',
    role: '7th Place Finalist · Bhopal Block',
    timeframe: '2026',
    focusArea: 'Open Data, Data Science & Visual Storytelling',
    summary:
      'Ranked in the top 10 (7th Place) among regional teams in Bhopal Block for rapid prototyping with Earth Information Jukebox.',
    takeaways: [
      'Ranked top 10 regionally for building Earth Information Jukebox under strict sprint timelines',
      'Transformed open Earth-observation datasets into interactive visual and audio exploration',
      'Bridged frontend storytelling with applied Data Science and environmental IoT concepts',
    ],
  },
];

export const TECH_STACK: TechItem[] = [
  {
    id: 'react',
    name: 'React',
    category: 'web',
    categoryLabel: 'Web & Frontend',
    role: 'UI Architecture',
    summary:
      'Component-driven interfaces, accessible hooks, and responsive full-stack web applications.',
    practicalUse:
      'Powers Study Tracker’s interactive planner views, modal workflows, and state-driven cognitive load meters.',
    sampleLabel: 'Component Hook Pattern',
    sampleCode: `const load = useMemo(
  () => calculateCognitiveLoad(studyBlocks),
  [studyBlocks]
);`,
    relatedProject: 'study-track',
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'ai-data',
    categoryLabel: 'AI, Data & Backend',
    role: 'Database & Auth',
    summary:
      'PostgreSQL schemas, row-level security, and real-time persistence powering Study Tracker.',
    practicalUse:
      'Stores per-student study blocks, difficulty weights, and completion logs with scoped row-level policies.',
    sampleLabel: 'Postgres Table Schema',
    sampleCode: `create table study_blocks (
  id uuid primary key default gen_random_uuid(),
  subject text not null,
  difficulty int check (difficulty between 1 and 3)
);`,
    relatedProject: 'study-track',
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'web',
    categoryLabel: 'Web & Frontend',
    role: 'Build & Tooling',
    summary:
      'Fast local development pipelines, ES module bundling, and clean modular asset builds.',
    practicalUse:
      'Used as the zero-lag build foundation across frontend web apps and hackathon prototypes.',
    sampleLabel: 'Production Pipeline',
    sampleCode: `vite build --mode production
// Outputs tree-shaken ES modules + CSS`,
    relatedProject: 'Portfolio & study-track',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'programming',
    categoryLabel: 'Programming & Data',
    role: 'AI/ML, Data Science & Geospatial',
    summary:
      'Geospatial analysis with Folium, AI/ML modeling, rapid backend scripting, and data pipelines.',
    practicalUse:
      'Powers LandSafe NER landslide risk mapping (Folium) and AI verification pipelines.',
    sampleLabel: 'Folium Risk Map Layer',
    sampleCode: `risk_map = folium.Map(location=[26.2, 92.9], zoom_start=6)
folium.CircleMarker(coords, radius=8, color="#22d3ee").add_to(risk_map)`,
    relatedProject: 'LandSafe NER & stale-detector',
  },
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    category: 'ai-data',
    categoryLabel: 'AI, Data & Dev Tools',
    role: 'Generative AI & Prompt Engineering',
    summary:
      'Rapid AI-assisted prototyping with Gemini, ChatGPT, Claude, OpenCode, Nano Banana, and structured prompts.',
    practicalUse:
      'Accelerates rapid hackathon prototyping and information reliability evaluation with Gemini.',
    sampleLabel: 'Structured Extraction Prompt',
    sampleCode: `{
  "module": "Dynamic Memory in C",
  "estimatedMinutes": 60,
  "difficultyTier": 3
}`,
    relatedProject: 'stale-detector & Study Tracker',
  },
  {
    id: 'c-lang',
    name: 'C',
    category: 'systems',
    categoryLabel: 'Systems & Core',
    role: 'Foundational & IoT Programming',
    summary:
      'Memory-level problem solving, pointers, algorithms, and CSE (IoT) microcontroller firmware readiness.',
    practicalUse:
      'Core first-year systems programming and foundation for IoT sensor & hardware telemetry.',
    sampleLabel: 'Ring Buffer Sampling',
    sampleCode: `float avg_window(const float *buf, size_t n) {
  float sum = 0.0f;
  for (size_t i = 0; i < n; ++i) sum += buf[i];
  return sum / (float)n;
}`,
    relatedProject: 'CSE (IoT) Systems & Hardware',
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'systems',
    categoryLabel: 'Systems & Core',
    role: 'Developer Environment',
    summary:
      'Shell scripting, Git & GitHub workflows, VS Code mastery, and terminal-first engineering.',
    practicalUse:
      'Daily command-line workflow for Git branching, running automated checks, and managing builds.',
    sampleLabel: 'Daily Dev Workflow',
    sampleCode: `git checkout -b feat/geospatial-map
npx tsx --test src/utils/*.test.ts && npm run build`,
    relatedProject: 'All Engineering Workflows',
  },
];

export const SKILL_CLUSTERS: SkillClusterItem[] = [
  {
    id: 'programming-cluster',
    category: 'programming',
    categoryLabel: 'Programming',
    title: 'Programming Languages',
    subtitle: 'Core languages spanning AI/Data & CSE (IoT) Systems',
    skills: [
      { label: 'Python', filterKey: 'Python' },
      { label: 'C', filterKey: 'C' },
      { label: 'Java (Currently Learning)', filterKey: 'Java' },
    ],
  },
  {
    id: 'ai-tools-cluster',
    category: 'ai-data',
    categoryLabel: 'AI, Data & Dev Tools',
    title: 'AI, Data Science & Dev Tools',
    subtitle: 'AI-assisted rapid prototyping, geospatial libraries, and version control',
    skills: [
      { label: 'Google AI Studio', filterKey: 'Google AI Studio' },
      { label: 'Gemini', filterKey: 'AI' },
      { label: 'ChatGPT', filterKey: 'AI' },
      { label: 'Claude', filterKey: 'AI' },
      { label: 'OpenCode' },
      { label: 'Nano Banana' },
      { label: 'Prompt Engineering', filterKey: 'AI' },
      { label: 'Python Libraries (Folium)', filterKey: 'Folium' },
      { label: 'Git & GitHub', filterKey: 'GitHub' },
      { label: 'VS Code' },
    ],
  },
  {
    id: 'leadership-cluster',
    category: 'leadership',
    categoryLabel: 'Professional & Leadership',
    title: 'Professional & Leadership Skills',
    subtitle: 'Workshop organization, technical storytelling, and hackathon pitching',
    skills: [
      { label: 'Public Speaking' },
      { label: 'Presentation & Pitching' },
      { label: 'Teamwork & Leadership' },
      { label: 'Problem-Solving' },
      { label: 'Video Editing' },
    ],
  },
];

export const CONCEPT_PROJECTS: ConceptProjectItem[] = [
  {
    id: 'landsafe-ner',
    name: 'LandSafe NER',
    badge: 'Hackathon Concept',
    eventTag: 'Smart India Hackathon Concept',
    year: '2026',
    techBadges: ['Python', 'Folium', 'AI/ML', 'Geospatial', 'IoT'],
    description:
      'AI-driven landslide early-warning and risk-monitoring concept tailored for Northeast India, leveraging Python and Folium for geospatial visualization.',
    highlights: [
      'Geospatial hazard mapping for Northeast India corridors built with Python & Folium',
      'AI-driven terrain and rainfall risk-monitoring pipeline for proactive landslide early warnings',
      'Designed as a Smart India Hackathon concept bridging Data Science, AI/ML & environmental IoT telemetry',
    ],
    telemetryLabels: {
      region: 'Northeast India (NER)',
      pipeline: 'Python + AI/ML Risk Scoring',
      geospatialEngine: 'Folium Interactive Layers',
    },
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'build-with-ai',
    rankBadge: '3rd Place',
    title: 'Build With AI Workshop',
    event: 'GDG / Campus AI Sprint',
    detail:
      'Awarded 3rd Place for building and pitching the Study Tracker web application under workshop sprint constraints.',
    accent: 'cyan',
  },
  {
    id: 'nasa-space-apps',
    rankBadge: '7th Place',
    title: 'NASA Space Apps Challenge (Bhopal Block)',
    event: 'Top 10 Regional Team',
    detail:
      'Ranked in the top 10 among regional teams in Bhopal Block for rapid prototyping with Earth Information Jukebox.',
    accent: 'sky',
  },
  {
    id: 'techno-vision-poster',
    rankBadge: '1st Prize',
    title: 'Techno Vision Poster-Making Competition',
    event: 'College Level · SATI Vidisha',
    detail:
      'Earned top honors at college level for clear visual communication and technical presentation.',
    accent: 'amber',
  },
  {
    id: 'aws-quiz',
    rankBadge: 'Winner',
    title: 'AWS Quiz Workshop',
    event: 'Cloud Computing Foundations',
    detail:
      'Demonstrated foundational knowledge in cloud computing architecture, storage, and deployment concepts.',
    accent: 'emerald',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-sih',
    title: 'Smart India Hackathon (SIH)',
    issuer: 'National Innovation & Prototyping',
    category: 'Participation Certificate',
  },
  {
    id: 'cert-vishwa-tech',
    title: 'Vishwa Tech',
    issuer: 'Technical Symposium & Engineering Showcase',
    category: 'Participation Certificate',
  },
  {
    id: 'cert-vbyld',
    title: 'My Bharat / Viksit Bharat Young Leaders Dialogue (VBYLD)',
    issuer: 'Essay Competition · Youth Leadership',
    category: 'Participation Certificate',
  },
];

export const LEADERSHIP_ROLES: LeadershipRoleItem[] = [
  {
    id: 'role-gdg',
    role: 'Official Core Member',
    organization: 'Google Developer Groups (GDG)',
    summary:
      'Organizing technical workshops, developer events, and peer-learning sessions across web development and AI.',
  },
  {
    id: 'role-ndli',
    role: 'Active Student Member',
    organization: 'National Digital Library of India (NDLI) Club',
    summary:
      'Promoting digital literacy and knowledge-driven campus initiatives for engineering cohorts at SATI Vidisha.',
  },
  {
    id: 'role-events',
    role: 'Event Organizer & Participant',
    organization: 'Campus Tech & Innovation Initiatives',
    summary:
      'Contributed directly to organizing and participating in flagship student tech events and competitive sprints.',
    highlights: [
      'Build With AI Workshop',
      'Build Your Fest (Stall Edition)',
      'Techno Vision — Poster Making & CodeCrack 3.0',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'study-track',
    title: 'STUDY-TRACK',
    subtitle: 'Academic Planner & Cognitive Load Tracker',
    status: 'Shipped',
    timeframe: '2026',
    stackSummary: 'React · Vite · Supabase · Tailwind CSS',
    description:
      'An intentional academic planner built for engineering students to balance deadlines alongside real cognitive fatigue. Instead of treating every task equally, STUDY-TRACK weights session duration by subject difficulty so learners avoid burnout before exam weeks.',
    highlights: [
      '3rd Place Winner — Build With AI Workshop for building & pitching the full web app',
      'Difficulty-weighted cognitive load meter calculating daily focus capacity',
      'Supabase PostgreSQL persistence for subject blocks, deadlines, and completion streaks',
    ],
    imageUrl: '/src/assets/images/project_study_track_1796229007096.jpg',
    imageAlt:
      'STUDY-TRACK dark-mode dashboard preview showing academic calendar and cognitive focus load analytics',
    liveDemoAvailable: true,
    sourceCodeUrl: 'https://github.com/architajain902-hope/study-track',
    architectureNotes: [
      'Frontend: React 19 with modular hooks and accessible keyboard-first task controls',
      'Database: Supabase Postgres tables for study_blocks and cognitive_metrics',
      'Load Engine: Weighted formula balancing duration minutes against 3-tier difficulty scores',
    ],
  },
];

export const INITIAL_STUDY_DEMO_TASKS: StudySessionTask[] = [
  {
    id: 'task-c',
    subject: 'CS-102',
    title: 'C Dynamic Memory & Pointers Lab',
    durationMinutes: 60,
    difficulty: 3,
    completed: false,
  },
  {
    id: 'task-math',
    subject: 'MA-101',
    title: 'Eigenvalues & Matrix Diagonalization',
    durationMinutes: 45,
    difficulty: 2,
    completed: false,
  },
  {
    id: 'task-react',
    subject: 'GDG',
    title: 'Supabase Auth & Row Policies Prep',
    durationMinutes: 40,
    difficulty: 2,
    completed: true,
  },
];

export const COMMAND_PALETTE_ITEMS: CommandActionItem[] = [
  {
    id: 'nav-about',
    title: 'Jump to About & Community',
    subtitle: 'B.Tech CSE (IoT), GDG Core Member, NDLI Club & Hackathons',
    group: 'Navigation',
    keywords: 'about community gdg ndli sih nasa space apps sati iot 2030',
    shortcut: 'G A',
  },
  {
    id: 'nav-stack',
    title: 'Jump to Stack & Skills',
    subtitle: 'React, Python, C, Folium, Gemini, Prompt Engineering & Leadership',
    group: 'Navigation',
    keywords:
      'stack skills tools react vite supabase python c java folium gemini claude chatgpt opencode nano banana git vscode public speaking',
    shortcut: 'G S',
  },
  {
    id: 'nav-projects',
    title: 'Jump to Featured Projects',
    subtitle: 'Live GitHub repos, LandSafe NER (SIH) & Stale Detector',
    group: 'Navigation',
    keywords:
      'projects study track earth jukebox neon orbit landsafe ner stale detector folium',
    shortcut: 'G P',
  },
  {
    id: 'nav-achievements',
    title: 'Jump to Achievements & Leadership',
    subtitle: 'Build With AI (3rd), NASA Space Apps (7th), Techno Vision (1st), GDG & NDLI',
    group: 'Navigation',
    keywords:
      'achievements awards certificates leadership gdg ndli aws quiz techno vision vbyld vishwa tech sih codecrack',
    shortcut: 'G L',
  },
  {
    id: 'toggle-architecture',
    title: 'Toggle Project Architecture Diagrams',
    subtitle: 'Switch project cards between Live UI and interactive system nodes',
    group: 'Actions',
    keywords: 'architecture diagram nodes flow client api supabase vercel folium',
    shortcut: 'A',
  },
  {
    id: 'nav-tracker',
    title: 'Jump to Live Progress Tracker',
    subtitle: 'Draggable GitHub constellation for 5 active repos',
    group: 'Navigation',
    keywords: 'tracker github constellation earth_jukebox neon orbit angry bird stale-detector',
    shortcut: 'G T',
  },
  {
    id: 'nav-contact',
    title: 'Jump to Contact & Resume Card',
    subtitle: 'Email, Vidisha MP, LinkedIn, GitHub & Full Resume view',
    group: 'Navigation',
    keywords: 'contact email location vidisha linkedin github message social form',
    shortcut: 'G C',
  },
  {
    id: 'open-resume',
    title: 'View Full Resume / CV',
    subtitle: 'Combined Education, Projects, Skills, Awards & Leadership + Print PDF',
    group: 'Actions',
    keywords: 'resume cv education sati vidisha print pdf full resume',
    shortcut: 'R',
  },
  {
    id: 'visit-github',
    title: 'Visit GitHub Profile',
    subtitle: 'github.com/architajain902-hope · Repositories & activity',
    group: 'Actions',
    keywords: 'github profile repos code open source architajain902-hope',
    href: PROFILE.githubUrl,
    shortcut: '↗',
  },
  {
    id: 'visit-linkedin',
    title: 'Visit LinkedIn Profile',
    subtitle: 'www.linkedin.com/in/archita-jain902 · Connect & experience',
    group: 'Actions',
    keywords: 'linkedin profile network connect sati archita-jain902',
    href: PROFILE.linkedinUrl,
    shortcut: '↗',
  },
  {
    id: 'copy-email',
    title: 'Copy Email Address',
    subtitle: PROFILE.email,
    group: 'Actions',
    keywords: 'copy email mail clipboard architajain902@gmail.com',
    shortcut: 'C',
  },
];

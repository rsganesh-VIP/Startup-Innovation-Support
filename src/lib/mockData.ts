import { Project, UserProfile, ChatMessage, ProjectFile, ProjectRoadmap, Notification } from '@/types/database';

export const DOMAINS_LIST = [
  'AI / Machine Learning',
  'EdTech',
  'FinTech',
  'HealthTech & MedTech',
  'AgriTech',
  'Web3 / Blockchain',
  'Cybersecurity',
  'Gaming & Esports',
  'SaaS & B2B Software',
  'E-Commerce & Social Commerce',
  'IoT & Robotics',
  'CleanTech & Green Energy'
];

export const TECH_STACK_OPTIONS = [
  'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Python',
  'FastAPI', 'PyTorch', 'TensorFlow', 'Supabase', 'PostgreSQL', 'MongoDB',
  'Docker', 'Flutter', 'React Native', 'Go', 'Rust', 'OpenAI API', 'Gemini API'
];

export const MOCK_CURRENT_USER: UserProfile = {
  id: 'usr_curr_101',
  fullName: 'Aarav Sharma',
  email: 'aarav.sharma@gmail.com',
  collegeEmail: 'aarav.22btech104@vnit.ac.in',
  phone: '+91 98765 43210',
  role: 'founder',
  college: 'Visvesvaraya National Institute of Technology (VNIT)',
  branch: 'Computer Science & Engineering',
  year: '2nd Year (B.Tech)',
  bio: 'Passionate about building AI-driven solutions for real-world problems. Looking for full-stack & ML devs to turn my startup idea into reality!',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
  skills: ['Product Strategy', 'UI/UX Design', 'Python', 'Market Research', 'Pitching'],
  domains: ['AI / Machine Learning', 'EdTech', 'SaaS & B2B Software'],
  githubUrl: 'https://github.com/aarav-sharma-dev',
  linkedinUrl: 'https://linkedin.com/in/aaravsharma-vnit',
  isVerified: true,
  completenessScore: 95,
  joinedAt: '2026-01-15'
};

export const MOCK_BUILDERS: UserProfile[] = [
  {
    id: 'usr_bld_201',
    fullName: 'Rohan Verma',
    email: 'rohan.verma@gmail.com',
    collegeEmail: 'rohan.v23@iitb.ac.in',
    phone: '+91 98123 45678',
    role: 'builder',
    college: 'IIT Bombay',
    branch: 'Computer Science',
    year: '2nd Year (B.Tech)',
    bio: 'Full-stack developer obsessed with Next.js 14, Supabase & WebSockets. Winner of HackIITB 2025. Eager to join high-potential student startups.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    skills: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Node.js'],
    domains: ['SaaS & B2B Software', 'FinTech', 'AI / Machine Learning'],
    githubUrl: 'https://github.com/rohan-builds',
    linkedinUrl: 'https://linkedin.com/in/rohanverma-dev',
    isVerified: true,
    completenessScore: 100,
    joinedAt: '2026-02-01'
  },
  {
    id: 'usr_bld_202',
    fullName: 'Ananya Deshmukh',
    email: 'ananya.d@gmail.com',
    collegeEmail: 'ananya.d24@bits-pilani.ac.in',
    phone: '+91 97654 32109',
    role: 'builder',
    college: 'BITS Pilani',
    branch: 'Electrical & Electronics',
    year: '1st Year (B.Tech)',
    bio: 'AI/ML research enthusiast. Skilled in PyTorch, Gemini API, and building RAG pipelines. Want to co-found an AI startup.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
    skills: ['Python', 'PyTorch', 'FastAPI', 'LangChain', 'Gemini API', 'Vector DBs'],
    domains: ['AI / Machine Learning', 'HealthTech & MedTech', 'EdTech'],
    githubUrl: 'https://github.com/ananya-ai',
    linkedinUrl: 'https://linkedin.com/in/ananyadeshmukh',
    isVerified: true,
    completenessScore: 90,
    joinedAt: '2026-02-10'
  },
  {
    id: 'usr_bld_203',
    fullName: 'Vikramaditya Nair',
    email: 'vikram.nair@gmail.com',
    collegeEmail: 'vikram.n22@nitk.edu.in',
    phone: '+91 98450 11223',
    role: 'builder',
    college: 'NIT Surathkal',
    branch: 'Information Technology',
    year: '2nd Year (B.Tech)',
    bio: 'Mobile App Developer (Flutter + Kotlin). Built 3 apps with 10k+ downloads. Looking to partner with visionary non-tech founders.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
    skills: ['Flutter', 'Dart', 'Firebase', 'REST APIs', 'Android Studio', 'State Management'],
    domains: ['EdTech', 'E-Commerce & Social Commerce', 'AgriTech'],
    githubUrl: 'https://github.com/vikram-flutter',
    linkedinUrl: 'https://linkedin.com/in/vikramnair-mobile',
    isVerified: true,
    completenessScore: 88,
    joinedAt: '2026-01-20'
  }
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'proj_101',
    title: 'StudySync AI — Instant Peer-to-Peer Exam Solver',
    description: 'An AI-augmented study platform where engineering students upload lecture PDFs or question papers. Gemini AI automatically parses syllabus topics, generates step-by-step interactive roadmaps, and pairs students with top-performing peer mentors in real-time.',
    founderId: 'usr_curr_101',
    founderName: 'Aarav Sharma',
    founderCollege: 'VNIT Nagpur',
    status: 'recruiting',
    domains: ['EdTech', 'AI / Machine Learning'],
    requiredTechStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Gemini API', 'PyTorch'],
    teamSizeNeeded: 4,
    currentTeamSize: 2,
    progressPercent: 35,
    ndaRequired: true,
    createdAt: '2026-03-01',
    updatedAt: '2026-03-05'
  },
  {
    id: 'proj_102',
    title: 'AgriSense — IoT & AI Crop Yield Optimizer for Small Farmers',
    description: 'Hardware + Mobile app solution for tier-2/3 Indian farmers. Soil sensors monitor moisture & NPK levels, sending telemetry to a light AI model that gives localized crop advisory in regional Indian languages via SMS and voice notes.',
    founderId: 'usr_fnd_301',
    founderName: 'Priya Kulkarni',
    founderCollege: 'COEP Pune',
    status: 'building',
    domains: ['AgriTech', 'IoT & Robotics', 'AI / Machine Learning'],
    requiredTechStack: ['Python', 'FastAPI', 'Flutter', 'Raspberry Pi', 'OpenAI API'],
    teamSizeNeeded: 3,
    currentTeamSize: 3,
    progressPercent: 60,
    ndaRequired: false,
    createdAt: '2026-02-15',
    updatedAt: '2026-03-04'
  },
  {
    id: 'proj_103',
    title: 'CampusGig — Decentralized Student Freelance Network',
    description: 'Connecting talented college coders & designers with early-stage startups for micro-gigs. Escrow payouts protected by smart contracts and peer review badges.',
    founderId: 'usr_fnd_302',
    founderName: 'Karan Patel',
    founderCollege: 'DTU Delhi',
    status: 'recruiting',
    domains: ['Web3 / Blockchain', 'FinTech', 'SaaS & B2B Software'],
    requiredTechStack: ['Next.js', 'Solidity', 'Ethers.js', 'Tailwind CSS', 'Supabase'],
    teamSizeNeeded: 5,
    currentTeamSize: 2,
    progressPercent: 20,
    ndaRequired: true,
    createdAt: '2026-02-28',
    updatedAt: '2026-03-06'
  }
];

export const MOCK_ROADMAP: ProjectRoadmap = {
  projectId: 'proj_101',
  summary: 'A 6-week structured product delivery timeline from zero to MVP launch for StudySync AI.',
  recommendedTechStack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Supabase (Auth + Realtime)', 'Google Gemini 1.5 API'],
  estimatedTotalWeeks: 6,
  phases: [
    {
      id: 'phase_1',
      phaseNumber: 1,
      title: 'Phase 1: Product Architecture & Wireframing',
      description: 'Define database schema, high-fidelity UI screens, and set up college email authentication.',
      status: 'completed',
      tasks: [
        { id: 't1', title: 'Design database schema for Users, Projects & Study Notes', description: 'Create PostgreSQL tables with RLS policies', completed: true, assignedRole: 'Backend Lead', estimatedDays: 3 },
        { id: 't2', title: 'Figma UI/UX Mockups for Dashboard & Workbench', description: 'Create responsive glassmorphic wireframes', completed: true, assignedRole: 'UI/UX Designer', estimatedDays: 4 },
        { id: 't3', title: 'Setup Next.js 14 project repository with Tailwind', description: 'Configure TypeScript, ESLint & directory structure', completed: true, assignedRole: 'Frontend Lead', estimatedDays: 1 }
      ]
    },
    {
      id: 'phase_2',
      phaseNumber: 2,
      title: 'Phase 2: Core Workbench & AI API Integration',
      description: 'Integrate Gemini API for PDF parsing and build the real-time chat & file upload system.',
      status: 'in_progress',
      tasks: [
        { id: 't4', title: 'Implement Gemini 1.5 PDF syllabus analyzer route', description: 'Extract key topics and generate quiz questions', completed: true, assignedRole: 'AI Engineer', estimatedDays: 5 },
        { id: 't5', title: 'Real-time WebSocket chat room using Supabase', description: 'Support instant messaging & code snippet highlighting', completed: true, assignedRole: 'Frontend Lead', estimatedDays: 4 },
        { id: 't6', title: 'Drag & Drop File Repository with live AI progress tracker', description: 'Analyze code files to update completion %', completed: false, assignedRole: 'Full Stack Dev', estimatedDays: 4 }
      ]
    },
    {
      id: 'phase_3',
      phaseNumber: 3,
      title: 'Phase 3: Testing, Security & Beta Release',
      description: 'Run automated end-to-end tests, implement college email OTP verification, and launch beta to 100 students.',
      status: 'pending',
      tasks: [
        { id: 't7', title: 'College Email OTP security verification middleware', description: 'Prevent fake accounts by verifying .edu & .ac.in emails', completed: false, assignedRole: 'Security Dev', estimatedDays: 3 },
        { id: 't8', title: 'Peer-to-Peer Jitsi Video Call integration in Workbench', description: 'Enable one-click video study sessions', completed: false, assignedRole: 'Frontend Lead', estimatedDays: 2 },
        { id: 't9', title: 'Beta Launch at VNIT & IIT Bombay', description: 'Onboard 100 initial student testers for feedback', completed: false, assignedRole: 'Founder', estimatedDays: 5 }
      ]
    }
  ],
  generatedAt: '2026-03-01T10:00:00Z'
};

export const MOCK_MESSAGES: ChatMessage[] = [
  {
    id: 'msg_1',
    projectId: 'proj_101',
    senderId: 'usr_curr_101',
    senderName: 'Aarav Sharma (Founder)',
    senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    senderRole: 'founder',
    content: 'Hey team! Welcome to the StudySync AI Workbench. I just uploaded the initial product pitch deck and syllabus parser requirements in the Files tab.',
    timestamp: '10:15 AM'
  },
  {
    id: 'msg_2',
    projectId: 'proj_101',
    senderId: 'usr_bld_201',
    senderName: 'Rohan Verma (Frontend Lead)',
    senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    senderRole: 'builder',
    content: 'Awesome! I looked at the Next.js setup. We have Tailwind CSS and Framer Motion ready. I will start working on the real-time chat component now.',
    timestamp: '10:18 AM'
  },
  {
    id: 'msg_3',
    projectId: 'proj_101',
    senderId: 'usr_bld_202',
    senderName: 'Ananya Deshmukh (AI Lead)',
    senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
    senderRole: 'builder',
    content: 'Nice! I tested Gemini 1.5 Flash on the engineering syllabus PDFs. The structured JSON output for milestone roadmap generation is working super fast 🚀',
    timestamp: '10:25 AM'
  }
];

export const MOCK_FILES: ProjectFile[] = [
  {
    id: 'file_1',
    projectId: 'proj_101',
    uploaderId: 'usr_curr_101',
    uploaderName: 'Aarav Sharma',
    fileName: 'StudySync_Architecture_Plan.pdf',
    fileSize: '2.4 MB',
    fileType: 'pdf',
    fileUrl: '#',
    uploadedAt: '2026-03-02',
    aiAnalyzed: true,
    analysisNotes: 'PDF verified. System architecture diagram matches Phase 1 roadmap specifications.'
  },
  {
    id: 'file_2',
    projectId: 'proj_101',
    uploaderId: 'usr_bld_201',
    uploaderName: 'Rohan Verma',
    fileName: 'GeminiRoadmapGenerator.tsx',
    fileSize: '48 KB',
    fileType: 'code',
    fileUrl: '#',
    uploadedAt: '2026-03-04',
    aiAnalyzed: true,
    analysisNotes: 'TypeScript code parsed cleanly. Implements full structured prompt calling Gemini 1.5 Flash API.'
  }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif_1',
    userId: 'usr_curr_101',
    title: 'New Collaboration Request!',
    message: 'Rohan Verma (IIT Bombay) wants to join StudySync AI as Frontend Lead.',
    type: 'collab_request',
    read: false,
    createdAt: '10 mins ago',
    linkUrl: '/dashboard/projects/proj_101'
  },
  {
    id: 'notif_2',
    userId: 'usr_curr_101',
    title: 'AI Progress Tracker Updated',
    message: 'Gemini AI analyzed new code uploads. Project progress increased to 35%!',
    type: 'roadmap_update',
    read: true,
    createdAt: '1 hour ago',
    linkUrl: '/dashboard/workbench/proj_101'
  }
];

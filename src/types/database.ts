export type UserRole = 'founder' | 'builder' | 'mentor' | 'investor';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  collegeEmail: string;
  phone: string;
  role: UserRole;
  college: string;
  branch: string;
  year: string;
  bio: string;
  avatarUrl: string;
  skills: string[];
  domains: string[];
  githubUrl?: string;
  linkedinUrl?: string;
  isVerified: boolean;
  completenessScore: number;
  joinedAt: string;
}

export interface RoadmapTask {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  assignedRole: string;
  estimatedDays: number;
}

export interface RoadmapPhase {
  id: string;
  phaseNumber: number;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed';
  tasks: RoadmapTask[];
}

export interface ProjectRoadmap {
  projectId: string;
  summary: string;
  recommendedTechStack: string[];
  estimatedTotalWeeks: number;
  phases: RoadmapPhase[];
  generatedAt: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  founderId: string;
  founderName: string;
  founderCollege: string;
  status: 'idea' | 'recruiting' | 'building' | 'testing' | 'launched';
  domains: string[];
  requiredTechStack: string[];
  teamSizeNeeded: number;
  currentTeamSize: number;
  progressPercent: number;
  ndaRequired: boolean;
  createdAt: string;
  updatedAt: string;
  roadmap?: ProjectRoadmap;
}

export interface ProjectMember {
  projectId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  userRole: UserRole;
  projectRole: string; // e.g. "Frontend Dev", "AI Engineer"
  joinedAt: string;
}

export interface ChatMessage {
  id: string;
  projectId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  senderRole: UserRole;
  content: string;
  fileUrl?: string;
  fileName?: string;
  timestamp: string;
}

export interface ProjectFile {
  id: string;
  projectId: string;
  uploaderId: string;
  uploaderName: string;
  fileName: string;
  fileSize: string;
  fileType: 'code' | 'pdf' | 'image' | 'doc';
  fileUrl: string;
  uploadedAt: string;
  aiAnalyzed: boolean;
  analysisNotes?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'collab_request' | 'invite' | 'chat' | 'roadmap_update' | 'nda';
  read: boolean;
  createdAt: string;
  linkUrl?: string;
}

export interface NDAAgreement {
  id: string;
  projectId: string;
  userId: string;
  userName: string;
  signedAt: string;
  ndaHash: string;
}

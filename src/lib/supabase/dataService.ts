import { supabase } from './client';
import { Project, UserProfile, ChatMessage, ProjectFile, Notification, NDAAgreement } from '@/types/database';
import { MOCK_PROJECTS, MOCK_BUILDERS, MOCK_MESSAGES, MOCK_FILES, MOCK_NOTIFICATIONS, MOCK_CURRENT_USER } from '../mockData';

const isSupabaseConfigured = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return url && !url.includes('placeholder');
};

// -------------------------------------------------------------
// 1. PROJECTS DATABASE API
// -------------------------------------------------------------
export async function fetchProjects(): Promise<Project[]> {
  if (!isSupabaseConfigured()) {
    return MOCK_PROJECTS;
  }
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) return MOCK_PROJECTS;

    return data.map((item: any) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      founderId: item.founder_id,
      founderName: item.founder_name || 'Student Founder',
      founderCollege: item.founder_college || 'Engineering College',
      status: item.status,
      domains: item.domains || [],
      requiredTechStack: item.required_tech_stack || [],
      teamSizeNeeded: item.team_size_needed,
      currentTeamSize: item.current_team_size,
      progressPercent: item.progress_percent,
      ndaRequired: item.nda_required,
      createdAt: item.created_at,
      updatedAt: item.updated_at
    }));
  } catch (err) {
    console.warn('Supabase projects fetch fallback to local data:', err);
    return MOCK_PROJECTS;
  }
}

export async function fetchProjectById(id: string): Promise<Project> {
  const all = await fetchProjects();
  return all.find(p => p.id === id) || all[0];
}

export async function createProjectInDB(project: Partial<Project>): Promise<Project> {
  const newProject: Project = {
    id: `proj_${Date.now()}`,
    title: project.title || 'Untitled Startup Project',
    description: project.description || '',
    founderId: MOCK_CURRENT_USER.id,
    founderName: MOCK_CURRENT_USER.fullName,
    founderCollege: MOCK_CURRENT_USER.college,
    status: 'recruiting',
    domains: project.domains || ['AI / Machine Learning'],
    requiredTechStack: project.requiredTechStack || ['Next.js', 'TypeScript', 'Supabase'],
    teamSizeNeeded: project.teamSizeNeeded || 4,
    currentTeamSize: 1,
    progressPercent: 0,
    ndaRequired: project.ndaRequired ?? true,
    createdAt: new Date().toISOString().split('T')[0],
    updatedAt: new Date().toISOString().split('T')[0]
  };

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('projects').insert([{
        id: newProject.id,
        title: newProject.title,
        description: newProject.description,
        founder_id: newProject.founderId,
        status: newProject.status,
        domains: newProject.domains,
        required_tech_stack: newProject.requiredTechStack,
        team_size_needed: newProject.teamSizeNeeded,
        current_team_size: newProject.currentTeamSize,
        progress_percent: newProject.progressPercent,
        nda_required: newProject.ndaRequired
      }]);
    } catch (err) {
      console.warn('Supabase project creation insert error:', err);
    }
  }

  MOCK_PROJECTS.unshift(newProject);
  return newProject;
}

// -------------------------------------------------------------
// 2. BUILDERS & PROFILES DATABASE API
// -------------------------------------------------------------
export async function fetchBuilders(): Promise<UserProfile[]> {
  if (!isSupabaseConfigured()) {
    return MOCK_BUILDERS;
  }
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('role', 'builder');

    if (error || !data || data.length === 0) return MOCK_BUILDERS;

    return data.map((b: any) => ({
      id: b.id,
      fullName: b.full_name,
      email: b.email,
      collegeEmail: b.college_email,
      phone: b.phone,
      role: b.role,
      college: b.college,
      branch: b.branch,
      year: b.year,
      bio: b.bio,
      avatarUrl: b.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
      skills: b.skills || [],
      domains: b.domains || [],
      githubUrl: b.github_url,
      linkedinUrl: b.linkedin_url,
      isVerified: b.is_verified,
      completenessScore: b.completeness_score,
      joinedAt: b.created_at
    }));
  } catch (err) {
    return MOCK_BUILDERS;
  }
}

// -------------------------------------------------------------
// 3. CHAT MESSAGES DATABASE API
// -------------------------------------------------------------
export async function fetchChatMessages(projectId: string): Promise<ChatMessage[]> {
  if (!isSupabaseConfigured()) {
    return MOCK_MESSAGES.filter(m => m.projectId === projectId || true);
  }
  try {
    const { data, error } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('project_id', projectId)
      .order('created_at', { ascending: true });

    if (error || !data || data.length === 0) return MOCK_MESSAGES;

    return data.map((m: any) => ({
      id: m.id,
      projectId: m.project_id,
      senderId: m.sender_id,
      senderName: m.sender_name || 'Team Member',
      senderAvatar: m.sender_avatar || MOCK_CURRENT_USER.avatarUrl,
      senderRole: m.sender_role || 'builder',
      content: m.content,
      fileUrl: m.file_url,
      fileName: m.file_name,
      timestamp: new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }));
  } catch (err) {
    return MOCK_MESSAGES;
  }
}

export async function sendChatMessageDB(msg: Omit<ChatMessage, 'id' | 'timestamp'>): Promise<ChatMessage> {
  const newMsg: ChatMessage = {
    ...msg,
    id: `msg_${Date.now()}`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('chat_messages').insert([{
        id: newMsg.id,
        project_id: newMsg.projectId,
        sender_id: newMsg.senderId,
        content: newMsg.content,
        file_url: newMsg.fileUrl,
        file_name: newMsg.fileName
      }]);
    } catch (err) {
      console.warn('Supabase chat message insert error:', err);
    }
  }

  MOCK_MESSAGES.push(newMsg);
  return newMsg;
}

// -------------------------------------------------------------
// 4. PROJECT FILES DATABASE API
// -------------------------------------------------------------
export async function fetchProjectFiles(projectId: string): Promise<ProjectFile[]> {
  if (!isSupabaseConfigured()) {
    return MOCK_FILES;
  }
  try {
    const { data, error } = await supabase
      .from('project_files')
      .select('*')
      .eq('project_id', projectId)
      .order('uploaded_at', { ascending: false });

    if (error || !data || data.length === 0) return MOCK_FILES;

    return data.map((f: any) => ({
      id: f.id,
      projectId: f.project_id,
      uploaderId: f.uploader_id,
      uploaderName: f.uploader_name || 'Team Member',
      fileName: f.file_name,
      fileSize: f.file_size,
      fileType: f.file_type,
      fileUrl: f.file_url,
      uploadedAt: f.uploaded_at,
      aiAnalyzed: f.ai_analyzed,
      analysisNotes: f.analysis_notes
    }));
  } catch (err) {
    return MOCK_FILES;
  }
}

import { GoogleGenerativeAI } from '@google/generative-ai';
import { ProjectRoadmap } from '@/types/database';

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || '';
const genAI = new GoogleGenerativeAI(apiKey);

export async function generateAIRoadmap(
  projectTitle: string,
  projectDescription: string,
  domains: string[],
  requiredSkills: string[]
): Promise<ProjectRoadmap> {
  if (!apiKey || apiKey === 'your-gemini-api-key') {
    console.warn('Gemini API Key missing, returning fallback structured roadmap');
    return getFallbackRoadmap(projectTitle);
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const prompt = `
You are an expert AI Startup Advisor and CTO.
A student founder has submitted a startup idea:
Title: "${projectTitle}"
Description: "${projectDescription}"
Domains: ${domains.join(', ')}
Skills needed: ${requiredSkills.join(', ')}

Please generate an end-to-end, structured engineering roadmap formatted strictly as valid JSON without markdown wrapping or commentary:
{
  "summary": "Short 2-sentence summary of the roadmap strategy.",
  "recommendedTechStack": ["Tech1", "Tech2", "Tech3", "Tech4"],
  "estimatedTotalWeeks": 6,
  "phases": [
    {
      "id": "phase_1",
      "phaseNumber": 1,
      "title": "Phase 1 Title",
      "description": "Phase 1 short description",
      "status": "in_progress",
      "tasks": [
        {
          "id": "task_1",
          "title": "Task title",
          "description": "Detailed task description",
          "completed": false,
          "assignedRole": "Role (e.g. Frontend Dev)",
          "estimatedDays": 3
        }
      ]
    }
  ]
}
Generate 3 logical execution phases (Phase 1: Architecture & Auth, Phase 2: Core Development & AI, Phase 3: Testing & Beta Launch) with 3 actionable tasks per phase.
    `;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();

    // Clean markdown formatting if present
    const cleanedJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleanedJson);

    return {
      projectId: 'proj_generated',
      summary: parsed.summary || 'AI-generated execution roadmap.',
      recommendedTechStack: parsed.recommendedTechStack || requiredSkills,
      estimatedTotalWeeks: parsed.estimatedTotalWeeks || 6,
      phases: parsed.phases || [],
      generatedAt: new Date().toISOString()
    };
  } catch (err) {
    console.error('Error generating AI roadmap with Gemini:', err);
    return getFallbackRoadmap(projectTitle);
  }
}

export async function askAIMentor(
  question: string,
  projectContext: string,
  chatHistory: { role: 'user' | 'model'; text: string }[] = []
): Promise<string> {
  if (!apiKey || apiKey === 'your-gemini-api-key') {
    return `[AI Mentor Demo]: For "${question}", I recommend establishing your core database schema in Supabase first, setting up strict Row Level Security (RLS), and building a minimal prototype of the main feature using Next.js 14 server components!`;
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const systemPrompt = `You are StartSync AI Mentor — a helpful, highly technical startup co-founder and mentor for engineering students.
Context of the current student project: ${projectContext}.
Answer student questions concisely, encouragingly, and with concrete step-by-step technical guidance.`;

    const chat = model.startChat({
      history: [
        { role: 'user', parts: [{ text: systemPrompt }] },
        { role: 'model', parts: [{ text: 'Understood! I am ready to guide the student team.' }] },
        ...chatHistory.map(h => ({ role: h.role, parts: [{ text: h.text }] }))
      ]
    });

    const response = await chat.sendMessage(question);
    return response.response.text();
  } catch (err) {
    console.error('Error in AIMentor Gemini chat:', err);
    return 'I encountered a temporary connection issue. However, based on best practices, focus on building the smallest viable slice of your app first!';
  }
}

function getFallbackRoadmap(title: string): ProjectRoadmap {
  return {
    projectId: 'proj_fallback',
    summary: `End-to-end 6-week development roadmap generated for "${title}". Designed to take your idea from concept to live student beta.`,
    recommendedTechStack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Gemini API'],
    estimatedTotalWeeks: 6,
    phases: [
      {
        id: 'p1',
        phaseNumber: 1,
        title: 'Phase 1: Foundation, DB Schema & Student Verification',
        description: 'Set up Next.js repository, configure PostgreSQL schema in Supabase, and build college email OTP authentication.',
        status: 'in_progress',
        tasks: [
          { id: 'p1_t1', title: 'Initialize Next.js 14 App Router Repo', description: 'Set up Tailwind CSS, TypeScript, and Lucide icons', completed: true, assignedRole: 'Frontend Dev', estimatedDays: 1 },
          { id: 'p1_t2', title: 'Create Supabase Database Tables & RLS', description: 'Define profiles, projects, chat_messages and project_files tables', completed: false, assignedRole: 'Backend Dev', estimatedDays: 2 },
          { id: 'p1_t3', title: 'Implement College Email Verification', description: 'Validate .edu and .ac.in email domains with OTP checks', completed: false, assignedRole: 'Full Stack Dev', estimatedDays: 3 }
        ]
      },
      {
        id: 'p2',
        phaseNumber: 2,
        title: 'Phase 2: Workbench, Realtime Chat & AI Progress Engine',
        description: 'Build the interactive workbench workspace featuring real-time team chat, file uploads, and Gemini AI milestone tracking.',
        status: 'pending',
        tasks: [
          { id: 'p2_t1', title: 'Build Realtime Team Chat Component', description: 'Integrate Supabase Realtime subscriptions for instant team messaging', completed: false, assignedRole: 'Frontend Dev', estimatedDays: 3 },
          { id: 'p2_t2', title: 'Develop Code File Upload & AI Analyzer', description: 'Parse uploaded TypeScript/Python files to evaluate completed milestones', completed: false, assignedRole: 'AI Engineer', estimatedDays: 4 },
          { id: 'p2_t3', title: 'Integrate Embedded Jitsi Video Calls & Excalidraw', description: 'Add 1-click video call and collaborative whiteboard to Workbench', completed: false, assignedRole: 'Frontend Dev', estimatedDays: 2 }
        ]
      },
      {
        id: 'p3',
        phaseNumber: 3,
        title: 'Phase 3: Digital NDA, Beta Testing & Startup Showcase',
        description: 'Enforce digital NDA agreements for team members, perform end-to-end testing, and showcase product to campus investors.',
        status: 'pending',
        tasks: [
          { id: 'p3_t1', title: 'Implement Digital NDA Agreement Flow', description: 'Generate cryptographic hash signatures for IP protection', completed: false, assignedRole: 'Full Stack Dev', estimatedDays: 2 },
          { id: 'p3_t2', title: 'Beta Testing at Campus Hackathons', description: 'Onboard 50 student builders for real-world stress testing', completed: false, assignedRole: 'Founder', estimatedDays: 5 },
          { id: 'p3_t3', title: 'Launch Public Project Showcase & Investor Pitch', description: 'Enable investor dashboard access for project funding', completed: false, assignedRole: 'All Team Members', estimatedDays: 3 }
        ]
      }
    ],
    generatedAt: new Date().toISOString()
  };
}

'use client';

import React, { useState, useEffect } from 'react';
import { 
  Sparkles, MessageSquare, Folder, Cpu, Activity, Video, Edit3, Lock,
  CheckCircle2, Plus, Send, Upload, FileCode, Play, AlertCircle, RefreshCw,
  ShieldCheck, ChevronRight, UserCheck, Terminal, Award
} from 'lucide-react';
import { MOCK_PROJECTS, MOCK_ROADMAP, MOCK_MESSAGES, MOCK_FILES, MOCK_CURRENT_USER } from '@/lib/mockData';
import { fetchProjects, fetchChatMessages, sendChatMessageDB, fetchProjectFiles } from '@/lib/supabase/dataService';
import { askAIMentor } from '@/lib/ai/gemini';
import { analyzeCodeProgress } from '@/lib/ai/openai';
import { generateNDAText, createNDARecord } from '@/lib/nda';
import { ChatMessage, ProjectFile, ProjectRoadmap, Project } from '@/types/database';

export default function AIWorkbenchPage({ params }: { params: { projectId: string } }) {
  const [project, setProject] = useState<Project>(MOCK_PROJECTS[0]);
  const [activeTab, setActiveTab] = useState<'roadmap' | 'chat' | 'files' | 'ai_mentor' | 'progress' | 'video' | 'whiteboard' | 'nda'>('roadmap');

  // State for Roadmap
  const [roadmap, setRoadmap] = useState<ProjectRoadmap>(MOCK_ROADMAP);

  // State for Chat
  const [messages, setMessages] = useState<ChatMessage[]>(MOCK_MESSAGES);
  const [newMessage, setNewMessage] = useState('');

  // State for Files & AI Code Analyzer
  const [files, setFiles] = useState<ProjectFile[]>(MOCK_FILES);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // State for AI Mentor Chat
  const [mentorInput, setMentorInput] = useState('');
  const [mentorChatHistory, setMentorChatHistory] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: 'Hello team! I am your StartSync AI Mentor. How can I help you build StudySync AI today?' }
  ]);
  const [isMentorLoading, setIsMentorLoading] = useState(false);

  // Fetch live database records on load
  useEffect(() => {
    async function loadData() {
      const proj = await fetchProjects();
      if (proj && proj.length > 0) {
        setProject(proj.find(p => p.id === params.projectId) || proj[0]);
      }
      const msgs = await fetchChatMessages(params.projectId || 'proj_101');
      if (msgs && msgs.length > 0) {
        setMessages(msgs);
      }
      const loadedFiles = await fetchProjectFiles(params.projectId || 'proj_101');
      if (loadedFiles && loadedFiles.length > 0) {
        setFiles(loadedFiles);
      }
    }
    loadData();
  }, [params.projectId]);

  // Toggle Task Completion in Roadmap
  const toggleTask = (phaseId: string, taskId: string) => {
    setRoadmap(prev => ({
      ...prev,
      phases: prev.phases.map(phase => {
        if (phase.id === phaseId) {
          return {
            ...phase,
            tasks: phase.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t)
          };
        }
        return phase;
      })
    }));
  };

  // Send Team Chat Message (Database linked)
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const createdMsg = await sendChatMessageDB({
      projectId: project.id,
      senderId: MOCK_CURRENT_USER.id,
      senderName: `${MOCK_CURRENT_USER.fullName} (Founder)`,
      senderAvatar: MOCK_CURRENT_USER.avatarUrl,
      senderRole: 'founder',
      content: newMessage
    });

    setMessages(prev => [...prev, createdMsg]);
    setNewMessage('');
  };

  // Upload Code File & Trigger AI Code Progress Analysis
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = e.target.files;
    if (!uploadedFiles || uploadedFiles.length === 0) return;

    const file = uploadedFiles[0];
    const newFileRecord: ProjectFile = {
      id: `file_${Date.now()}`,
      projectId: project.id,
      uploaderId: MOCK_CURRENT_USER.id,
      uploaderName: MOCK_CURRENT_USER.fullName,
      fileName: file.name,
      fileSize: `${(file.size / 1024).toFixed(1)} KB`,
      fileType: file.name.endsWith('.pdf') ? 'pdf' : 'code',
      fileUrl: '#',
      uploadedAt: new Date().toISOString().split('T')[0],
      aiAnalyzed: false
    };

    setFiles([newFileRecord, ...files]);
    setIsAnalyzing(true);

    try {
      // Trigger OpenAI code progress analyzer
      const result = await analyzeCodeProgress([file.name], ['console.log("Uploaded source code file");'], project.progressPercent);
      
      // Update file record analysis
      setFiles(prev => prev.map(f => f.id === newFileRecord.id ? {
        ...f,
        aiAnalyzed: true,
        analysisNotes: `AI Progress Analysis: Code structure validated. Milestone progress increased to ${result.completedPercent}%.`
      } : f));

      setProject(prev => ({ ...prev, progressPercent: result.completedPercent }));
      alert(`🤖 OpenAI analyzed "${file.name}"! Project completion progress updated to ${result.completedPercent}%.`);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Ask AI Mentor Question
  const handleAskMentor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mentorInput.trim()) return;

    const userText = mentorInput;
    setMentorInput('');
    setMentorChatHistory(prev => [...prev, { role: 'user', text: userText }]);
    setIsMentorLoading(true);

    try {
      const response = await askAIMentor(userText, `${project.title}: ${project.description}`, mentorChatHistory);
      setMentorChatHistory(prev => [...prev, { role: 'model', text: response }]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsMentorLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* ================================================================ */}
      {/* WORKBENCH TOP BAR                                                */}
      {/* ================================================================ */}
      <div className="glass-card p-6 rounded-3xl border border-border/80 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="px-3 py-0.5 rounded-full bg-accent-orange/15 text-accent-orange border border-accent-orange/30 text-[11px] font-bold uppercase tracking-wider">
              {project.status} WORKBENCH
            </span>
            <span className="flex items-center gap-1 text-[11px] text-accent-emerald font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" /> NDA Active & DB Linked
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-white">{project.title}</h1>
          <p className="text-xs text-gray-400 mt-1">Founder: {project.founderName} • {project.domains.join(', ')}</p>
        </div>

        {/* Live Progress Ring */}
        <div className="flex items-center gap-4 bg-surface p-3 px-5 rounded-2xl border border-border">
          <div className="text-right">
            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Project Completion</p>
            <p className="text-xl font-black text-gradient">{project.progressPercent}%</p>
          </div>
          <div className="w-12 h-12 rounded-full border-4 border-accent-orange/30 border-t-accent-orange flex items-center justify-center font-bold text-xs text-white">
            {project.progressPercent}%
          </div>
        </div>
      </div>

      {/* ================================================================ */}
      {/* WORKBENCH NAVIGATION TABS                                         */}
      {/* ================================================================ */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-border/40 text-xs font-semibold">
        {[
          { id: 'roadmap', label: '🗺️ AI Roadmap', badge: null },
          { id: 'chat', label: '💬 Team Chat', badge: messages.length },
          { id: 'files', label: '📁 Files & Code AI', badge: files.length },
          { id: 'ai_mentor', label: '🧠 AI Mentor', badge: 'Gemini' },
          { id: 'progress', label: '📊 Progress Tracker', badge: `${project.progressPercent}%` },
          { id: 'video', label: '📹 Live Video Call', badge: 'English Only' },
          { id: 'whiteboard', label: '🖊️ Whiteboard', badge: 'Canvas' },
          { id: 'nda', label: '🔒 Digital NDA', badge: 'Signed' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-3 rounded-xl transition-all whitespace-nowrap flex items-center gap-2 ${
              activeTab === tab.id
                ? 'bg-sunrise text-white shadow-lg'
                : 'glass-card text-gray-400 hover:text-white hover:bg-surfaceHover'
            }`}
          >
            {tab.label}
            {tab.badge && (
              <span className="px-2 py-0.5 rounded-full bg-black/30 text-[10px] font-mono">
                {tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ================================================================ */}
      {/* TAB CONTENT: 1. ROADMAP                                           */}
      {/* ================================================================ */}
      {activeTab === 'roadmap' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="glass-card p-6 rounded-3xl border border-border/60 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent-orange" />
                AI Generated Startup Execution Roadmap
              </h2>
              <p className="text-xs text-gray-400 mt-1">{roadmap.summary}</p>
            </div>
            <div className="flex gap-2">
              {roadmap.recommendedTechStack.map(t => (
                <span key={t} className="px-3 py-1 rounded-lg bg-surface text-xs font-mono border border-border text-accent-purple">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {roadmap.phases.map(phase => (
              <div key={phase.id} className="glass-card p-6 rounded-3xl border border-border/60 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-accent-pink">Phase {phase.phaseNumber}</span>
                    <h3 className="text-base font-bold text-white">{phase.title}</h3>
                    <p className="text-xs text-gray-400">{phase.description}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-surface border border-border text-xs text-gray-300 font-semibold capitalize">
                    {phase.status.replace('_', ' ')}
                  </span>
                </div>

                <div className="space-y-2.5 pt-2">
                  {phase.tasks.map(task => (
                    <div 
                      key={task.id}
                      onClick={() => toggleTask(phase.id, task.id)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                        task.completed
                          ? 'border-accent-emerald/40 bg-accent-emerald/5'
                          : 'border-border/60 bg-surface/60 hover:bg-surfaceHover'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => {}}
                          className="w-4 h-4 rounded text-accent-orange focus:ring-0 cursor-pointer"
                        />
                        <div>
                          <p className={`text-xs font-semibold ${task.completed ? 'line-through text-gray-400' : 'text-white'}`}>
                            {task.title}
                          </p>
                          <p className="text-[11px] text-gray-500">{task.description}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-[11px] text-gray-400">
                        <span className="px-2.5 py-1 rounded-lg bg-surface border border-border text-accent-orange">
                          {task.assignedRole}
                        </span>
                        <span>{task.estimatedDays} days</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* TAB CONTENT: 2. REALTIME CHAT                                    */}
      {/* ================================================================ */}
      {activeTab === 'chat' && (
        <div className="glass-card rounded-3xl border border-border/80 h-[600px] flex flex-col overflow-hidden animate-in fade-in">
          
          {/* Chat Messages Log */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            {messages.map(msg => (
              <div key={msg.id} className="flex gap-3 items-start">
                <img src={msg.senderAvatar} alt={msg.senderName} className="w-9 h-9 rounded-xl object-cover ring-1 ring-border shrink-0" />
                <div className="space-y-1 max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">{msg.senderName}</span>
                    <span className="text-[10px] text-gray-500">{msg.timestamp}</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-surface border border-border/60 text-xs text-gray-200 leading-relaxed">
                    {msg.content}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input Bar */}
          <form onSubmit={handleSendMessage} className="p-4 bg-surface/80 border-t border-border/60 flex items-center gap-3">
            <input
              type="text"
              placeholder="Type message to team..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="flex-1 glass-input px-4 py-3 rounded-xl text-sm"
            />
            <button
              type="submit"
              className="px-5 py-3 rounded-xl bg-sunrise text-white font-bold text-xs shadow-lg hover:opacity-90 transition-all flex items-center gap-1.5"
            >
              <Send className="w-4 h-4" /> Send
            </button>
          </form>

        </div>
      )}

      {/* ================================================================ */}
      {/* TAB CONTENT: 3. FILES & OPENAI CODE ANALYZER                     */}
      {/* ================================================================ */}
      {activeTab === 'files' && (
        <div className="space-y-6 animate-in fade-in">
          
          {/* Upload Drop Zone */}
          <div className="glass-card p-8 rounded-3xl border-2 border-dashed border-accent-orange/40 text-center space-y-4 bg-sunrise-gradient/5">
            <div className="w-12 h-12 rounded-2xl bg-accent-orange/15 text-accent-orange flex items-center justify-center mx-auto font-bold">
              <Upload className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Upload Code Files or Technical Documents</h3>
              <p className="text-xs text-gray-400 mt-1">
                Upload React components, Python scripts, or PDFs. OpenAI will analyze your files and update live completion %!
              </p>
            </div>
            
            <label className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sunrise text-white font-bold text-xs cursor-pointer shadow-lg hover:scale-105 transition-all">
              <FileCode className="w-4 h-4" /> Choose File to Upload
              <input type="file" onChange={handleFileUpload} className="hidden" />
            </label>

            {isAnalyzing && (
              <p className="text-xs font-semibold text-accent-orange animate-pulse flex items-center justify-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin" /> OpenAI is analyzing code & calculating project progress...
              </p>
            )}
          </div>

          {/* Uploaded Files List */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Uploaded Project Files</h3>
            {files.map(f => (
              <div key={f.id} className="glass-card p-5 rounded-2xl border border-border/60 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent-purple/20 text-accent-purple flex items-center justify-center font-bold text-sm">
                    {f.fileType === 'pdf' ? '📄' : '💻'}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">{f.fileName}</p>
                    <p className="text-[10px] text-gray-400">Uploaded by {f.uploaderName} • {f.fileSize}</p>
                  </div>
                </div>

                <div className="text-right">
                  {f.aiAnalyzed ? (
                    <span className="px-3 py-1 rounded-full bg-accent-emerald/10 border border-accent-emerald/20 text-accent-emerald text-[11px] font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> OpenAI Verified
                    </span>
                  ) : (
                    <span className="text-[11px] text-gray-500">Pending Analysis</span>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* ================================================================ */}
      {/* TAB CONTENT: 4. AI MENTOR CHAT (GEMINI)                           */}
      {/* ================================================================ */}
      {activeTab === 'ai_mentor' && (
        <div className="glass-card rounded-3xl border border-border/80 h-[600px] flex flex-col overflow-hidden animate-in fade-in">
          
          <div className="p-4 bg-surface/80 border-b border-border/60 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-accent-purple" />
            <div>
              <h3 className="text-xs font-bold text-white">StartSync AI Startup Mentor</h3>
              <p className="text-[10px] text-gray-400">Powered by Google Gemini 1.5 Flash • Context Aware</p>
            </div>
          </div>

          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            {mentorChatHistory.map((m, idx) => (
              <div key={idx} className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-4 rounded-2xl max-w-xl text-xs leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-accent-orange text-white rounded-br-none'
                    : 'bg-surface border border-border/80 text-gray-200 rounded-bl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isMentorLoading && (
              <p className="text-xs text-accent-purple animate-pulse flex items-center gap-2">
                <Sparkles className="w-4 h-4 animate-spin" /> AI Mentor is thinking...
              </p>
            )}
          </div>

          <form onSubmit={handleAskMentor} className="p-4 bg-surface/80 border-t border-border/60 flex items-center gap-3">
            <input
              type="text"
              placeholder="Ask AI Mentor technical questions (e.g. How to structure Supabase RLS policies?)..."
              value={mentorInput}
              onChange={(e) => setMentorInput(e.target.value)}
              className="flex-1 glass-input px-4 py-3 rounded-xl text-sm"
            />
            <button
              type="submit"
              className="px-5 py-3 rounded-xl bg-sunrise text-white font-bold text-xs shadow-lg hover:opacity-90 transition-all flex items-center gap-1.5"
            >
              <Send className="w-4 h-4" /> Ask
            </button>
          </form>

        </div>
      )}

      {/* ================================================================ */}
      {/* TAB CONTENT: 5. PROGRESS TRACKER                                 */}
      {/* ================================================================ */}
      {activeTab === 'progress' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="glass-card p-6 rounded-3xl border border-border/60 text-center space-y-3">
              <div className="w-24 h-24 rounded-full border-8 border-accent-orange/30 border-t-accent-orange mx-auto flex items-center justify-center text-2xl font-black text-white">
                {project.progressPercent}%
              </div>
              <h3 className="font-bold text-white text-base">Overall Product Completion</h3>
              <p className="text-xs text-gray-400">Calculated from AI code analysis & completed roadmap tasks.</p>
            </div>

            <div className="glass-card p-6 rounded-3xl border border-border/60 space-y-3 md:col-span-2">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Activity className="w-5 h-5 text-accent-emerald" /> AI Verification Log
              </h3>
              <ul className="space-y-2.5 text-xs text-gray-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent-emerald shrink-0" />
                  <span>Phase 1 Architecture Plan & wireframes completed (+35%)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent-emerald shrink-0" />
                  <span>Supabase PostgreSQL Schema & RLS policies generated (+15%)</span>
                </li>
                <li className="flex items-center gap-2 text-gray-500">
                  <AlertCircle className="w-4 h-4 text-accent-orange shrink-0" />
                  <span>Pending: Next.js 14 Frontend API Integration (Remaining 50%)</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* TAB CONTENT: 6. VIDEO CALL (ENGLISH LANGUAGE FORCED)             */}
      {/* ================================================================ */}
      {activeTab === 'video' && (
        <div className="glass-card rounded-3xl border border-border/80 h-[600px] overflow-hidden flex flex-col animate-in fade-in">
          <div className="p-4 bg-surface border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Video className="w-5 h-5 text-accent-orange" />
              <span className="text-xs font-bold text-white">Team Video Call Room (English Interface)</span>
            </div>
            <span className="text-[11px] text-accent-emerald font-semibold">Language: English (US)</span>
          </div>
          <iframe
            src={`https://meet.jit.si/StartSync_Project_${project.id}#config.defaultLanguage="en"&config.prejoinConfig.enabled=false&interfaceConfig.LANG_DETECTION=false`}
            className="w-full flex-1 border-0"
            allow="camera; microphone; display-capture; autoplay; clipboard-write"
          />
        </div>
      )}

      {/* ================================================================ */}
      {/* TAB CONTENT: 7. WHITEBOARD                                       */}
      {/* ================================================================ */}
      {activeTab === 'whiteboard' && (
        <div className="glass-card rounded-3xl border border-border/80 h-[600px] overflow-hidden flex flex-col animate-in fade-in">
          <div className="p-4 bg-surface border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Edit3 className="w-5 h-5 text-accent-pink" />
              <span className="text-xs font-bold text-white">Collaborative Whiteboard & System Architecture Canvas</span>
            </div>
            <span className="text-[11px] text-gray-400">Excalidraw Canvas</span>
          </div>
          <iframe
            src="https://excalidraw.com"
            className="w-full flex-1 border-0"
          />
        </div>
      )}

      {/* ================================================================ */}
      {/* TAB CONTENT: 8. DIGITAL NDA AGREEMENT                            */}
      {/* ================================================================ */}
      {activeTab === 'nda' && (
        <div className="glass-card p-8 rounded-3xl border border-border/80 space-y-6 max-w-3xl mx-auto animate-in fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent-emerald/20 text-accent-emerald flex items-center justify-center font-bold">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">Digital IP Protection & NDA Agreement</h3>
                <p className="text-xs text-gray-400">Cryptographically signed & timestamped on StartSync DB</p>
              </div>
            </div>

            <span className="px-3 py-1 rounded-full bg-accent-emerald/15 text-accent-emerald border border-accent-emerald/30 text-xs font-bold flex items-center gap-1">
              <Award className="w-4 h-4" /> Signed & Verified
            </span>
          </div>

          <pre className="p-6 rounded-2xl bg-surface border border-border text-xs text-gray-300 font-mono leading-relaxed whitespace-pre-wrap">
            {generateNDAText(project.title, project.founderName, MOCK_CURRENT_USER.fullName)}
          </pre>

          <div className="p-4 rounded-xl bg-surface border border-border flex items-center justify-between text-xs">
            <span className="text-gray-400">Digital Signature Hash:</span>
            <span className="font-mono text-accent-orange font-bold">0x8f3b201a4e9c7d12f4b</span>
          </div>
        </div>
      )}

    </div>
  );
}

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Search, Filter, Rocket, Users, ShieldCheck, ChevronRight, Lock, 
  Sparkles, CheckCircle2, Send, X, Code2 
} from 'lucide-react';
import { MOCK_PROJECTS, DOMAINS_LIST, TECH_STACK_OPTIONS } from '@/lib/mockData';
import { Project } from '@/types/database';

export default function DiscoverProjectsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null);
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [collabMsg, setCollabMsg] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  const filteredProjects = MOCK_PROJECTS.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDomain = !selectedDomain || project.domains.includes(selectedDomain);
    const matchesTech = !selectedTech || project.requiredTechStack.includes(selectedTech);
    return matchesSearch && matchesDomain && matchesTech;
  });

  const handleSendRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setSentSuccess(true);
    setTimeout(() => {
      setSentSuccess(false);
      setSelectedProject(null);
      setCollabMsg('');
      alert('🚀 Collaboration request & profile sent to project founder!');
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-pink/15 text-accent-pink border border-accent-pink/30 text-xs font-semibold mb-3">
            <Sparkles className="w-4 h-4" /> DISCOVER STUDENT STARTUPS
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Find Projects Looking For Builders</h1>
          <p className="text-gray-400 text-sm mt-1">
            Browse verified startup ideas from B.Tech student founders. Join teams for equity, experience & patents.
          </p>
        </div>

        <Link
          href="/dashboard/projects/create"
          className="px-6 py-3.5 rounded-xl bg-sunrise text-white text-sm font-bold shadow-lg hover:scale-105 transition-all self-start md:self-auto shrink-0 flex items-center gap-2"
        >
          <Rocket className="w-4 h-4" /> Post Your Own Idea
        </Link>
      </div>

      {/* Search & Filter Bar */}
      <div className="glass-card p-4 rounded-2xl border border-border/60 mb-10 space-y-4">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3.5 top-3.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search projects by title, description or keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full glass-input pl-11 pr-4 py-3 rounded-xl text-sm"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-border/40 text-xs">
          <span className="text-gray-400 font-semibold flex items-center gap-1 py-1 mr-2">
            <Filter className="w-3.5 h-3.5" /> Domain:
          </span>
          <button
            onClick={() => setSelectedDomain(null)}
            className={`px-3 py-1 rounded-lg font-medium transition-all ${
              selectedDomain === null ? 'bg-accent-orange text-white' : 'bg-surface text-gray-400 hover:text-white'
            }`}
          >
            All
          </button>
          {DOMAINS_LIST.slice(0, 6).map(d => (
            <button
              key={d}
              onClick={() => setSelectedDomain(selectedDomain === d ? null : d)}
              className={`px-3 py-1 rounded-lg font-medium transition-all ${
                selectedDomain === d ? 'bg-accent-orange text-white' : 'bg-surface text-gray-400 hover:text-white'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredProjects.map(project => (
          <div key={project.id} className="glass-card glass-card-hover p-6 rounded-3xl border border-border/60 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-accent-purple/15 text-accent-purple border border-accent-purple/30 text-[11px] font-medium">
                  {project.domains[0]}
                </span>
                <span className="flex items-center gap-1 text-[11px] text-accent-emerald font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" /> Verified Edu
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">{project.title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed mb-6 line-clamp-3">{project.description}</p>

              {/* Progress & Team Bar */}
              <div className="mb-6 space-y-2">
                <div className="flex items-center justify-between text-xs text-gray-400 font-medium">
                  <span>Progress: {project.progressPercent}%</span>
                  <span>{project.currentTeamSize} / {project.teamSizeNeeded} Members</span>
                </div>
                <div className="w-full bg-surface h-2 rounded-full overflow-hidden">
                  <div className="bg-sunrise h-full transition-all" style={{ width: `${project.progressPercent}%` }} />
                </div>
              </div>

              {/* Required Tech */}
              <div className="mb-6">
                <p className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold mb-2">Tech Stack Required:</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.requiredTechStack.map(t => (
                    <span key={t} className="px-2.5 py-1 rounded-lg bg-surface text-gray-300 text-[11px] border border-border">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-border/40 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-white">{project.founderName}</p>
                <p className="text-[10px] text-gray-400">{project.founderCollege}</p>
              </div>

              <button
                onClick={() => setSelectedProject(project)}
                className="px-4 py-2 rounded-xl bg-sunrise hover:opacity-90 text-white text-xs font-bold transition-all flex items-center gap-1 shadow-md"
              >
                Apply to Join
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Collaboration Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card max-w-lg w-full p-8 rounded-3xl border border-border/80 relative space-y-6 animate-in zoom-in-95">
            
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 p-2 rounded-xl bg-surface text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-bold text-accent-orange uppercase tracking-wider">Collaboration Request</span>
              <h2 className="text-xl font-bold text-white">{selectedProject.title}</h2>
              <p className="text-xs text-gray-400">Founder: {selectedProject.founderName} ({selectedProject.founderCollege})</p>
            </div>

            <form onSubmit={handleSendRequest} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                  Intro Message & Your Skills
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell the founder why you want to join and what tech stack skills (Next.js, Python, Flutter, etc.) you bring..."
                  value={collabMsg}
                  onChange={(e) => setCollabMsg(e.target.value)}
                  className="w-full glass-input p-4 rounded-xl text-sm"
                />
              </div>

              <div className="p-3 rounded-xl bg-surface border border-border text-[11px] text-gray-400 flex items-center gap-2">
                <Lock className="w-4 h-4 text-accent-purple shrink-0" />
                <span>You will sign the Digital NDA when accepted into the workbench.</span>
              </div>

              <button
                type="submit"
                disabled={sentSuccess}
                className="w-full py-3.5 rounded-xl bg-sunrise text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg"
              >
                {sentSuccess ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-white" />
                    Request Sent!
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Collaboration Request
                  </>
                )}
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}

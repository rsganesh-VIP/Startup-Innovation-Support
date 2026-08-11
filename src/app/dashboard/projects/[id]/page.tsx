'use client';

import React from 'react';
import Link from 'next/link';
import { Rocket, ShieldCheck, Lock, Users, ArrowRight, Code2, Sparkles, CheckCircle2 } from 'lucide-react';
import { MOCK_PROJECTS, MOCK_BUILDERS } from '@/lib/mockData';

export default function ProjectDetailsPage({ params }: { params: { id: string } }) {
  const project = MOCK_PROJECTS[0]; // StudySync AI

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
      
      {/* Header Banner */}
      <div className="glass-card p-8 md:p-10 rounded-3xl border border-border/80 space-y-6">
        
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-accent-purple/15 text-accent-purple border border-accent-purple/30 text-xs font-semibold">
              {project.domains[0]}
            </span>
            <span className="px-3 py-1 rounded-full bg-accent-orange/15 text-accent-orange border border-accent-orange/30 text-xs font-bold uppercase">
              {project.status}
            </span>
          </div>

          <span className="flex items-center gap-1.5 text-xs font-semibold text-accent-emerald">
            <ShieldCheck className="w-4 h-4" /> 100% Edu Email Verified
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">{project.title}</h1>
        
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{project.description}</p>

        {/* Founder Info */}
        <div className="pt-4 border-t border-border/40 flex items-center justify-between text-xs">
          <div>
            <p className="font-bold text-white text-sm">{project.founderName}</p>
            <p className="text-gray-400">{project.founderCollege}</p>
          </div>

          <Link
            href={`/dashboard/workbench/${project.id}`}
            className="px-6 py-3 rounded-xl bg-sunrise text-white font-bold text-xs flex items-center gap-2 shadow-lg hover:scale-105 transition-all"
          >
            <Rocket className="w-4 h-4" /> Enter AI Workbench Workspace
          </Link>
        </div>

      </div>

      {/* Required Tech Stack & Team */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <div className="glass-card p-6 rounded-3xl border border-border/60 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Required Tech Stack</h3>
          <div className="flex flex-wrap gap-2">
            {project.requiredTechStack.map(tech => (
              <span key={tech} className="px-3 py-1.5 rounded-xl bg-surface border border-border text-xs text-gray-200 font-medium">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="glass-card p-6 rounded-3xl border border-border/60 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Team Capacity</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-gray-300">
              <span>Team Members Joined:</span>
              <span className="font-bold text-white">{project.currentTeamSize} / {project.teamSizeNeeded}</span>
            </div>
            <div className="w-full bg-surface h-2 rounded-full overflow-hidden">
              <div className="bg-sunrise h-full" style={{ width: `${(project.currentTeamSize / project.teamSizeNeeded) * 100}%` }} />
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

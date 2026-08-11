'use client';

import React, { useState } from 'react';
import { 
  ShieldCheck, Github, Linkedin, Mail, Phone, BookOpen, Award, 
  Sparkles, CheckCircle2, Edit3, UserCheck 
} from 'lucide-react';
import { MOCK_CURRENT_USER, DOMAINS_LIST, TECH_STACK_OPTIONS } from '@/lib/mockData';

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState(MOCK_CURRENT_USER);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditing(false);
    alert('✅ Student Profile updated successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
      
      {/* Profile Header Card */}
      <div className="glass-card p-8 rounded-3xl border border-border/80 relative overflow-hidden">
        
        <div className="absolute top-0 right-0 w-64 h-64 bg-sunrise-gradient/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
          <img
            src={user.avatarUrl}
            alt={user.fullName}
            className="w-24 h-24 rounded-3xl object-cover ring-4 ring-accent-orange/40 shadow-xl"
          />

          <div className="flex-1 text-center sm:text-left space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <h1 className="text-2xl font-extrabold text-white">{user.fullName}</h1>
                  <ShieldCheck className="w-5 h-5 text-accent-emerald" />
                </div>
                <p className="text-xs text-accent-orange font-semibold">{user.college}</p>
                <p className="text-xs text-gray-400">{user.branch} • {user.year}</p>
              </div>

              <button
                onClick={() => setIsEditing(!isEditing)}
                className="px-4 py-2 rounded-xl bg-surface hover:bg-surfaceHover border border-border text-xs font-bold text-gray-200 transition-all flex items-center justify-center gap-1.5"
              >
                <Edit3 className="w-4 h-4 text-accent-pink" />
                {isEditing ? 'Cancel Edit' : 'Edit Profile'}
              </button>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed pt-2">{user.bio}</p>

            {/* Badges */}
            <div className="pt-3 flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs">
              <span className="px-3 py-1 rounded-full bg-accent-emerald/15 text-accent-emerald border border-accent-emerald/30 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Edu Email Verified
              </span>
              <span className="px-3 py-1 rounded-full bg-accent-purple/15 text-accent-purple border border-accent-purple/30 font-semibold uppercase">
                Role: {user.role}
              </span>
              <span className="px-3 py-1 rounded-full bg-accent-orange/15 text-accent-orange border border-accent-orange/30 font-semibold">
                Completeness: {user.completenessScore}%
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Edit Form or View Sections */}
      {isEditing ? (
        <form onSubmit={handleSave} className="glass-card p-8 rounded-3xl border border-border/80 space-y-6">
          <h3 className="text-lg font-bold text-white">Edit Profile Details</h3>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Bio & Vision</label>
            <textarea
              rows={4}
              value={user.bio}
              onChange={(e) => setUser({ ...user, bio: e.target.value })}
              className="w-full glass-input p-4 rounded-xl text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">GitHub URL</label>
              <input
                type="url"
                value={user.githubUrl || ''}
                onChange={(e) => setUser({ ...user, githubUrl: e.target.value })}
                className="w-full glass-input px-4 py-3 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">LinkedIn URL</label>
              <input
                type="url"
                value={user.linkedinUrl || ''}
                onChange={(e) => setUser({ ...user, linkedinUrl: e.target.value })}
                className="w-full glass-input px-4 py-3 rounded-xl text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-sunrise text-white font-bold text-sm shadow-lg hover:opacity-90 transition-all"
          >
            Save Profile Changes
          </button>
        </form>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Skills & Domains */}
          <div className="glass-card p-6 rounded-3xl border border-border/60 space-y-6">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Skills & Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {user.skills.map(s => (
                  <span key={s} className="px-3 py-1.5 rounded-xl bg-surface border border-border text-xs text-gray-200 font-medium">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Target Startup Domains</h3>
              <div className="flex flex-wrap gap-2">
                {user.domains.map(d => (
                  <span key={d} className="px-3 py-1.5 rounded-xl bg-accent-orange/15 border border-accent-orange/30 text-xs text-accent-orange font-medium">
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Contact & Verification Info */}
          <div className="glass-card p-6 rounded-3xl border border-border/60 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Verification Credentials</h3>
            
            <div className="space-y-3 text-xs text-gray-300">
              <div className="p-3 rounded-xl bg-surface border border-border flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-accent-pink" /> College Email:
                </span>
                <span className="font-mono text-white font-semibold">{user.collegeEmail}</span>
              </div>

              <div className="p-3 rounded-xl bg-surface border border-border flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-accent-purple" /> Phone Number:
                </span>
                <span className="font-mono text-white font-semibold">{user.phone}</span>
              </div>

              <div className="p-3 rounded-xl bg-surface border border-border flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Github className="w-4 h-4 text-white" /> GitHub Linked:
                </span>
                <a href={user.githubUrl} target="_blank" rel="noreferrer" className="text-accent-orange hover:underline font-mono">
                  aarav-sharma-dev
                </a>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}

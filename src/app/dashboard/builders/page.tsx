'use client';

import React, { useState } from 'react';
import { Search, ShieldCheck, Github, Linkedin, Award, Send, CheckCircle2, X } from 'lucide-react';
import { MOCK_BUILDERS, TECH_STACK_OPTIONS } from '@/lib/mockData';
import { UserProfile } from '@/types/database';

export default function FindBuildersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [invitedBuilder, setInvitedBuilder] = useState<UserProfile | null>(null);
  const [inviteSent, setInviteSent] = useState(false);

  const filteredBuilders = MOCK_BUILDERS.filter(b => {
    const matchesSearch = b.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          b.college.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          b.bio.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSkill = !selectedSkill || b.skills.includes(selectedSkill);
    return matchesSearch && matchesSkill;
  });

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    setInviteSent(true);
    setTimeout(() => {
      setInviteSent(false);
      setInvitedBuilder(null);
      alert(`🚀 Project invitation sent to ${invitedBuilder?.fullName}!`);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Header */}
      <div className="mb-10">
        <span className="text-xs font-bold uppercase tracking-wider text-accent-purple">Student Builder Network</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">Find Skilled Student Coders</h1>
        <p className="text-gray-400 text-sm mt-1">
          Explore verified student developers, AI researchers, and full-stack coders from top engineering institutes.
        </p>
      </div>

      {/* Search & Skill Filter */}
      <div className="glass-card p-4 rounded-2xl border border-border/60 mb-10 space-y-4">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3.5 top-3.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search builders by name, college (IIT, BITS, VNIT) or bio..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full glass-input pl-11 pr-4 py-3 rounded-xl text-sm"
          />
        </div>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-border/40 text-xs">
          <span className="text-gray-400 font-semibold py-1 mr-2">Filter Skill:</span>
          <button
            onClick={() => setSelectedSkill(null)}
            className={`px-3 py-1 rounded-lg font-medium transition-all ${
              selectedSkill === null ? 'bg-accent-purple text-white' : 'bg-surface text-gray-400 hover:text-white'
            }`}
          >
            All
          </button>
          {TECH_STACK_OPTIONS.slice(0, 8).map(s => (
            <button
              key={s}
              onClick={() => setSelectedSkill(selectedSkill === s ? null : s)}
              className={`px-3 py-1 rounded-lg font-medium transition-all ${
                selectedSkill === s ? 'bg-accent-purple text-white' : 'bg-surface text-gray-400 hover:text-white'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Builders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredBuilders.map(builder => (
          <div key={builder.id} className="glass-card glass-card-hover p-6 rounded-3xl border border-border/60 flex flex-col justify-between">
            
            <div>
              {/* Header Avatar & Name */}
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={builder.avatarUrl}
                  alt={builder.fullName}
                  className="w-14 h-14 rounded-2xl object-cover ring-2 ring-accent-purple/40"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-white text-base">{builder.fullName}</h3>
                    <ShieldCheck className="w-4 h-4 text-accent-emerald" />
                  </div>
                  <p className="text-xs text-accent-pink font-semibold">{builder.college}</p>
                  <p className="text-[11px] text-gray-400">{builder.branch} • {builder.year}</p>
                </div>
              </div>

              <p className="text-gray-300 text-xs leading-relaxed mb-6 line-clamp-3">{builder.bio}</p>

              {/* Skills */}
              <div className="mb-6">
                <p className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold mb-2">Verified Skills:</p>
                <div className="flex flex-wrap gap-1.5">
                  {builder.skills.map(s => (
                    <span key={s} className="px-2.5 py-1 rounded-lg bg-surface text-gray-300 text-[11px] border border-border">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-border/40 flex items-center justify-between">
              <div className="flex items-center gap-3 text-gray-400">
                {builder.githubUrl && (
                  <a href={builder.githubUrl} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {builder.linkedinUrl && (
                  <a href={builder.linkedinUrl} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
              </div>

              <button
                onClick={() => setInvitedBuilder(builder)}
                className="px-4 py-2 rounded-xl bg-sunrise hover:opacity-90 text-white text-xs font-bold transition-all shadow-md"
              >
                Invite to Project
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Invite Modal */}
      {invitedBuilder && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card max-w-md w-full p-8 rounded-3xl border border-border/80 relative space-y-6 animate-in zoom-in-95">
            <button
              onClick={() => setInvitedBuilder(null)}
              className="absolute top-6 right-6 p-2 rounded-xl bg-surface text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-bold text-accent-purple uppercase tracking-wider">Send Project Invite</span>
              <h2 className="text-xl font-bold text-white">Invite {invitedBuilder.fullName}</h2>
              <p className="text-xs text-gray-400">{invitedBuilder.college} • {invitedBuilder.branch}</p>
            </div>

            <form onSubmit={handleSendInvite} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                  Select Project to Invite To
                </label>
                <select className="w-full glass-input px-4 py-3 rounded-xl text-sm bg-surface">
                  <option>StudySync AI — Instant Peer-to-Peer Exam Solver</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-sunrise text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg"
              >
                {inviteSent ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" /> Invite Sent!
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Invite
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

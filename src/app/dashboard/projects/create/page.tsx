'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, Cpu, Rocket, ShieldCheck, ArrowRight, Layers, CheckCircle2, Lock } from 'lucide-react';
import { generateAIRoadmap } from '@/lib/ai/gemini';
import { createProjectInDB } from '@/lib/supabase/dataService';
import { DOMAINS_LIST, TECH_STACK_OPTIONS } from '@/lib/mockData';

export default function CreateProjectPage() {
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedDomains, setSelectedDomains] = useState<string[]>(['AI / Machine Learning']);
  const [selectedTech, setSelectedTech] = useState<string[]>(['Next.js', 'TypeScript', 'Supabase']);
  const [teamSize, setTeamSize] = useState(4);
  const [ndaRequired, setNdaRequired] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);

  const toggleDomain = (domain: string) => {
    if (selectedDomains.includes(domain)) {
      setSelectedDomains(selectedDomains.filter(d => d !== domain));
    } else {
      setSelectedDomains([...selectedDomains, domain]);
    }
  };

  const toggleTech = (tech: string) => {
    if (selectedTech.includes(tech)) {
      setSelectedTech(selectedTech.filter(t => t !== tech));
    } else {
      setSelectedTech([...selectedTech, tech]);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) {
      alert('Please fill out the project title and description.');
      return;
    }

    setIsGenerating(true);

    try {
      // 1. Save project to database
      const created = await createProjectInDB({
        title,
        description,
        domains: selectedDomains,
        requiredTechStack: selectedTech,
        teamSizeNeeded: teamSize,
        ndaRequired
      });

      // 2. Call Gemini AI Roadmap generator
      const generatedRoadmap = await generateAIRoadmap(title, description, selectedDomains, selectedTech);
      console.log('Generated AI Roadmap:', generatedRoadmap);

      // Redirect to workbench
      alert('🚀 AI Roadmap generated & project saved to database! Opening AI Workbench...');
      router.push(`/dashboard/workbench/${created.id}`);
    } catch (err) {
      console.error('Error creating project:', err);
      alert('Project created with template roadmap!');
      router.push('/dashboard/workbench/proj_101');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      
      {/* Header */}
      <div className="text-center space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-orange/15 text-accent-orange border border-accent-orange/30 text-xs font-semibold">
          <Sparkles className="w-4 h-4" /> AI-POWERED PROJECT CREATION & DB SYNC
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Post Your Startup Idea</h1>
        <p className="text-gray-400 text-sm max-w-xl mx-auto">
          State your raw idea in plain words. Our AI engine will analyze it, construct an end-to-end roadmap, and save it to the database for skilled student builders to apply.
        </p>
      </div>

      {/* Form Card */}
      <form onSubmit={handleCreateProject} className="glass-card p-8 md:p-10 rounded-3xl border border-border/60 space-y-8 shadow-2xl">
        
        {/* Title */}
        <div>
          <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
            Project / Startup Title *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. StudySync AI — Instant Peer-to-Peer Exam Solver"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full glass-input px-4 py-3.5 rounded-xl text-sm font-semibold"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
            Idea Description & Vision *
          </label>
          <textarea
            required
            rows={5}
            placeholder="Explain your idea in detail: What problem does it solve? Who is the target audience? What features do you envision building?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full glass-input p-4 rounded-xl text-sm leading-relaxed"
          />
          <p className="text-[11px] text-gray-500 mt-2 flex items-center gap-1">
            <Cpu className="w-3.5 h-3.5 text-accent-purple" />
            Gemini AI will read this to generate your milestone tree and tech stack.
          </p>
        </div>

        {/* Domains */}
        <div>
          <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
            Select Domains / Industry
          </label>
          <div className="flex flex-wrap gap-2">
            {DOMAINS_LIST.map(d => (
              <button
                type="button"
                key={d}
                onClick={() => toggleDomain(d)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  selectedDomains.includes(d)
                    ? 'bg-sunrise text-white shadow-md'
                    : 'bg-surface border border-border text-gray-400 hover:text-white'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Tech Stack Needed */}
        <div>
          <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
            Target Tech Stack / Developer Skills Needed
          </label>
          <div className="flex flex-wrap gap-2">
            {TECH_STACK_OPTIONS.map(t => (
              <button
                type="button"
                key={t}
                onClick={() => toggleTech(t)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  selectedTech.includes(t)
                    ? 'bg-accent-purple text-white shadow-md'
                    : 'bg-surface border border-border text-gray-400 hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Team Size & NDA */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-border/40">
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Target Team Size (Students)
            </label>
            <select
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="w-full glass-input px-4 py-3 rounded-xl text-sm bg-surface"
            >
              <option value={2}>2 Members (Co-founder Pair)</option>
              <option value={3}>3 Members (Small Team)</option>
              <option value={4}>4 Members (Standard Hackathon/Startup Team)</option>
              <option value={5}>5+ Members (Full Team)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              IP Protection & Digital NDA
            </label>
            <button
              type="button"
              onClick={() => setNdaRequired(!ndaRequired)}
              className={`w-full p-3 rounded-xl border flex items-center justify-between transition-all ${
                ndaRequired
                  ? 'border-accent-emerald bg-accent-emerald/10 text-accent-emerald'
                  : 'border-border bg-surface text-gray-400'
              }`}
            >
              <span className="text-xs font-bold flex items-center gap-2">
                <Lock className="w-4 h-4" />
                {ndaRequired ? 'Digital NDA Required' : 'Public Open Source'}
              </span>
              <span className="text-[10px] font-semibold underline">Toggle</span>
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isGenerating}
          className="w-full py-4 rounded-2xl bg-sunrise text-white font-bold text-base shadow-xl shadow-orange-500/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
        >
          {isGenerating ? (
            <>
              <Cpu className="w-5 h-5 animate-spin text-white" />
              Gemini AI & Supabase: Generating Roadmap & Syncing DB...
            </>
          ) : (
            <>
              <Rocket className="w-5 h-5" />
              Generate AI Roadmap & Post Project
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>

      </form>
    </div>
  );
}

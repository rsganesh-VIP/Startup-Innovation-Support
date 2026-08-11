'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import ParticleGlobe from '@/components/3d/ParticleGlobe';
import { 
  Sparkles, Rocket, Users, ShieldCheck, Cpu, ArrowRight, CheckCircle2, 
  HelpCircle, Lock, TrendingUp, Lightbulb, Code2, Share2, Layers, Award,
  ChevronRight, Play
} from 'lucide-react';
import { DOMAINS_LIST, MOCK_PROJECTS } from '@/lib/mockData';

export default function LandingPage() {
  const [activeDomain, setActiveDomain] = useState<string | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const filteredProjects = activeDomain
    ? MOCK_PROJECTS.filter(p => p.domains.includes(activeDomain))
    : MOCK_PROJECTS;

  return (
    <div className="relative w-full overflow-hidden bg-background text-gray-100">

      {/* Decorative Gradient Flares */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-accent-orange/20 via-accent-pink/15 to-accent-purple/20 blur-[140px] pointer-events-none rounded-full" />

      {/* ================================================================ */}
      {/* 1. HERO SECTION WITH 3D PARTICLE GLOBE                           */}
      {/* ================================================================ */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-accent-orange/30 text-xs font-semibold text-accent-orange shadow-lg shadow-orange-500/10">
              <Sparkles className="w-4 h-4 animate-spin-slow text-accent-pink" />
              <span>THE #1 STUDENT STARTUP & BUILDER NETWORK</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Have a Great Idea But <br />
              <span className="text-gradient">Don&apos;t Know How To Code?</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-gray-300 font-normal leading-relaxed max-w-2xl">
              StartSync connects visionary students (1st & 2nd year B.Tech) with skilled student developers. 
              Form teams, generate instant <span className="text-white font-semibold">AI roadmaps</span>, protect your IP with <span className="text-white font-semibold">Digital NDAs</span>, and build profitable startups together.
            </p>

            {/* Hero CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <Link
                href="/dashboard/projects/create"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-sunrise text-white font-bold text-base flex items-center justify-center gap-3 shadow-xl shadow-orange-500/25 hover:scale-[1.03] transition-all active:scale-[0.98] group"
              >
                <Rocket className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                Post Your Idea & Get AI Roadmap
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/dashboard/discover"
                className="w-full sm:w-auto px-7 py-4 rounded-2xl glass-card border border-border/80 text-gray-200 hover:text-white hover:bg-surfaceHover font-semibold text-base flex items-center justify-center gap-2 transition-all"
              >
                <Users className="w-5 h-5 text-accent-purple" />
                Explore Projects Looking for Coders
              </Link>
            </div>

            {/* Verified Student Stats Pill */}
            <div className="pt-6 flex items-center gap-6 justify-center lg:justify-start text-xs text-gray-400 border-t border-border/40">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-accent-emerald" />
                <span>100% Edu Email Verified</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-accent-orange" />
                <span>Digital NDA Protected</span>
              </div>
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-accent-purple" />
                <span>Gemini 1.5 & GPT-4o Powered</span>
              </div>
            </div>

          </div>

          {/* Right 3D Visual Canvas */}
          <div className="lg:col-span-5 relative h-[450px] sm:h-[500px] w-full flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-radial from-accent-purple/20 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
            <ParticleGlobe />

            {/* Floating Glass Stats Badge Over 3D Globe */}
            <div className="absolute bottom-6 left-4 glass-card p-3.5 rounded-2xl border border-white/10 shadow-2xl flex items-center gap-3 animate-float pointer-events-none">
              <div className="w-10 h-10 rounded-xl bg-accent-orange/20 flex items-center justify-center text-accent-orange font-bold">
                🚀
              </div>
              <div>
                <p className="text-xs font-bold text-white">35+ Live Campus Startups</p>
                <p className="text-[10px] text-gray-400">IIT Bombay, VNIT, BITS & DTU</p>
              </div>
            </div>

            <div className="absolute top-8 right-4 glass-card p-3 rounded-2xl border border-white/10 shadow-2xl flex items-center gap-2.5 animate-float pointer-events-none" style={{ animationDelay: '2s' }}>
              <div className="w-3 h-3 rounded-full bg-accent-emerald animate-ping" />
              <p className="text-xs font-semibold text-white">Realtime AI Progress Tracker</p>
            </div>
          </div>

        </div>
      </section>

      {/* ================================================================ */}
      {/* 2. HOW IT WORKS (3-STEP ANIMATED FLOW)                            */}
      {/* ================================================================ */}
      <section className="py-20 bg-surface/50 border-y border-border/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-accent-pink">Seamless Collaboration Flow</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              From Blank Idea to Launch in <span className="text-gradient">3 Simple Steps</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">
              No technical knowledge? No problem. Our platform bridges the gap between vision and execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Step 1 */}
            <div className="glass-card glass-card-hover p-8 rounded-3xl relative group">
              <div className="w-14 h-14 rounded-2xl bg-accent-orange/15 border border-accent-orange/30 flex items-center justify-center text-accent-orange font-extrabold text-2xl mb-6 group-hover:scale-110 transition-transform">
                01
              </div>
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-accent-orange" />
                Post Your Idea
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Describe your startup concept in plain English. Select your target industry domain, target market, and what roles you need.
              </p>
              <div className="mt-6 pt-4 border-t border-border/40 text-xs font-semibold text-accent-orange flex items-center gap-1">
                Zero coding required <ChevronRight className="w-4 h-4" />
              </div>
            </div>

            {/* Step 2 */}
            <div className="glass-card glass-card-hover p-8 rounded-3xl relative group">
              <div className="w-14 h-14 rounded-2xl bg-accent-pink/15 border border-accent-pink/30 flex items-center justify-center text-accent-pink font-extrabold text-2xl mb-6 group-hover:scale-110 transition-transform">
                02
              </div>
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-accent-pink" />
                AI Builds The Roadmap
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Our Gemini AI engine analyzes your description and builds a complete phase-by-phase roadmap, recommends the ideal tech stack, and sets milestone tasks.
              </p>
              <div className="mt-6 pt-4 border-t border-border/40 text-xs font-semibold text-accent-pink flex items-center gap-1">
                Powered by Gemini 1.5 <ChevronRight className="w-4 h-4" />
              </div>
            </div>

            {/* Step 3 */}
            <div className="glass-card glass-card-hover p-8 rounded-3xl relative group">
              <div className="w-14 h-14 rounded-2xl bg-accent-purple/15 border border-accent-purple/30 flex items-center justify-center text-accent-purple font-extrabold text-2xl mb-6 group-hover:scale-110 transition-transform">
                03
              </div>
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <Share2 className="w-5 h-5 text-accent-purple" />
                Form Team & Share Equity
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Matched student builders review your roadmap, sign a binding Digital NDA, join your workbench, and start coding for profit & share split!
              </p>
              <div className="mt-6 pt-4 border-t border-border/40 text-xs font-semibold text-accent-purple flex items-center gap-1">
                Legal NDA & Profit Lock <ChevronRight className="w-4 h-4" />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ================================================================ */}
      {/* 3. DOMAIN EXPLORER & FEATURED PROJECTS                           */}
      {/* ================================================================ */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-accent-orange">Explore By Domain</span>
            <h2 className="text-3xl font-extrabold text-white mt-1">Discover Active Student Projects</h2>
          </div>
          <Link 
            href="/dashboard/discover" 
            className="text-xs font-bold text-accent-orange hover:underline flex items-center gap-1"
          >
            View All Projects ({MOCK_PROJECTS.length}) <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Domain Filter Pills */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          <button
            onClick={() => setActiveDomain(null)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeDomain === null
                ? 'bg-sunrise text-white shadow-md'
                : 'glass-card text-gray-300 hover:text-white hover:bg-surfaceHover'
            }`}
          >
            All Domains
          </button>
          {DOMAINS_LIST.slice(0, 8).map(domain => (
            <button
              key={domain}
              onClick={() => setActiveDomain(activeDomain === domain ? null : domain)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeDomain === domain
                  ? 'bg-sunrise text-white shadow-md'
                  : 'glass-card text-gray-300 hover:text-white hover:bg-surfaceHover'
              }`}
            >
              {domain}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredProjects.map(project => (
            <div key={project.id} className="glass-card glass-card-hover p-6 rounded-3xl flex flex-col justify-between border border-border/50">
              
              <div>
                {/* Domain & Status badges */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-accent-purple/15 text-accent-purple border border-accent-purple/30 text-[11px] font-medium">
                    {project.domains[0]}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-accent-orange/10 text-accent-orange border border-accent-orange/20 text-[10px] font-bold uppercase tracking-wider">
                    {project.status}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">{project.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed mb-6 line-clamp-3">{project.description}</p>
                
                {/* Required Tech Stack */}
                <div className="mb-6">
                  <p className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold mb-2">Required Tech Stack:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.requiredTechStack.map(tech => (
                      <span key={tech} className="px-2.5 py-1 rounded-lg bg-surface text-gray-300 text-[11px] border border-border">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-4 border-t border-border/40 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-white">{project.founderName}</p>
                  <p className="text-[10px] text-gray-400">{project.founderCollege}</p>
                </div>
                <Link
                  href={`/dashboard/projects/${project.id}`}
                  className="px-3.5 py-2 rounded-xl bg-surfaceHover hover:bg-accent-orange text-white text-xs font-bold transition-all flex items-center gap-1 group"
                >
                  View Details
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>

            </div>
          ))}
        </div>

      </section>

      {/* ================================================================ */}
      {/* 4. ADDRESSING DRAWBACKS & LOOPHOLES (FAQ SECTION)                 */}
      {/* ================================================================ */}
      <section className="py-20 bg-surface/40 border-t border-border/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-3 mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-pink/10 text-accent-pink text-xs border border-accent-pink/20 font-semibold">
              <HelpCircle className="w-4 h-4" /> Addressing Drawbacks & Key Questions
            </span>
            <h2 className="text-3xl font-extrabold text-white">How We Solve Common Startup Platform Concerns</h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto">
              We proactively built mechanisms for revenue generation, IP protection, fake profile verification, and team alignment.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "1) How will we (the platform team) generate revenue?",
                a: "StartSync employs a 3-tier monetization model: (a) Freemium AI Workbench tokens for advanced code analysis & roadmap regenerations, (b) Premium Recruiter & Investor Dashboard subscriptions allowing venture funds & recruiters to scout top B.Tech builders, and (c) Success Fee — a small percentage fee (2-3%) on funded campus startups matching with seed investors."
              },
              {
                q: "2) How do we market and advertise our product to students?",
                a: "We leverage a Campus Ambassador network across 200+ colleges in India, partner directly with College E-Cells (Entrepreneurship Cells), sponsor prize pools at top B.Tech hackathons, and run targeted Instagram/LinkedIn developer community challenges."
              },
              {
                q: "3) What if a developer creates a fake profile and steals idea information?",
                a: "All accounts require mandatory College Email verification (.ac.in / .edu) AND Mobile OTP verification. Furthermore, non-team members can only see high-level project summaries. Full tech architecture & details are hidden until a developer signs the binding Digital NDA within the project workspace."
              },
              {
                q: "4) What if team members disagree after team formation & leak the idea?",
                a: "Every member signs a digital IP & NDA Agreement upon joining. The cryptographic hash of the agreement is timestamped on the database. If a member leaves, their NDA remains active legally, preventing them from exploiting or leaking the startup concept."
              }
            ].map((faq, idx) => (
              <div 
                key={idx} 
                className="glass-card rounded-2xl overflow-hidden border border-border/60 transition-all"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-white hover:text-accent-orange transition-colors"
                >
                  <span className="text-base sm:text-lg flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent-emerald shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronRight className={`w-5 h-5 shrink-0 transition-transform ${activeFaq === idx ? 'rotate-90 text-accent-orange' : 'text-gray-500'}`} />
                </button>
                {activeFaq === idx && (
                  <div className="px-6 pb-6 pt-2 text-sm text-gray-300 border-t border-border/30 leading-relaxed animate-in fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================================================================ */}
      {/* 5. CALL TO ACTION BANNER                                         */}
      {/* ================================================================ */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-10 md:p-16 border border-accent-orange/30 bg-sunrise-gradient/10 relative overflow-hidden text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-sunrise p-0.5 mx-auto shadow-xl shadow-orange-500/30 flex items-center justify-center">
            <div className="w-full h-full bg-background rounded-[14px] flex items-center justify-center">
              <Rocket className="w-8 h-8 text-accent-orange" />
            </div>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white max-w-2xl mx-auto leading-tight">
            Ready to Turn Your Idea into India&apos;s Next <span className="text-gradient">Tech Startup?</span>
          </h2>
          <p className="text-gray-300 text-sm sm:text-base max-w-xl mx-auto">
            Join thousands of B.Tech students who are building software, finding co-founders, and creating patents together.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard/projects/create"
              className="px-8 py-4 rounded-2xl bg-sunrise text-white font-bold text-base shadow-xl hover:scale-105 transition-all"
            >
              Start Building Free Now
            </Link>
            <Link
              href="/dashboard/workbench/proj_101"
              className="px-8 py-4 rounded-2xl glass-card text-white font-semibold text-base hover:bg-surfaceHover transition-all flex items-center gap-2"
            >
              <Play className="w-4 h-4 text-accent-orange fill-accent-orange" /> Launch Demo Workbench
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

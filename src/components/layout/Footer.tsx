import React from 'react';
import Link from 'next/link';
import { Sparkles, Github, ShieldCheck, Heart, Award } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full glass-card border-t border-border/60 bg-background/90 pt-16 pb-8 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-border/40">
          
          {/* Col 1: Brand */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-sunrise p-0.5 flex items-center justify-center shadow-lg shadow-orange-500/20">
                <div className="w-full h-full bg-background rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-accent-orange" />
                </div>
              </div>
              <span className="font-bold text-xl tracking-tight text-white">Start<span className="text-gradient">Sync</span></span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              The premier student startup launchpad connecting visionaries with builders across 500+ engineering & tech colleges.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-emerald/10 text-accent-emerald text-xs border border-accent-emerald/20 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" /> 100% Edu Email Verified
              </span>
            </div>
          </div>

          {/* Col 2: Platform Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase">Platform</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/dashboard/discover" className="hover:text-accent-orange transition-colors">Explore Startup Ideas</Link></li>
              <li><Link href="/dashboard/builders" className="hover:text-accent-orange transition-colors">Find Skilled Developers</Link></li>
              <li><Link href="/dashboard/workbench/proj_101" className="hover:text-accent-orange transition-colors">AI Workbench Workspace</Link></li>
              <li><Link href="/dashboard/projects/create" className="hover:text-accent-orange transition-colors">Post Your Project</Link></li>
            </ul>
          </div>

          {/* Col 3: Trust & Anti-Fraud */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase">Trust & Security</h4>
            <ul className="space-y-2 text-xs">
              <li><span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"><Award className="w-3.5 h-3.5 text-accent-purple" /> Digital NDA Contracts</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">College Email Verification</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Phone OTP Protection</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">IP & Profit Share Lock</span></li>
            </ul>
          </div>

          {/* Col 4: Target Audience */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase">Targeted Colleges</h4>
            <p className="text-xs text-gray-400">IITs, NITs, BITS, DTU, COEP, IIITs, VIT, SRM, Manipal & 400+ B.Tech Institutions across India.</p>
            <div className="pt-2">
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-surface border border-border text-accent-orange">
                Powered by Gemini & OpenAI
              </span>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} StartSync Inc. Designed for Student Entrepreneurs & Builders.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-gray-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-gray-400 cursor-pointer flex items-center gap-1">
              Made with <Heart className="w-3 h-3 text-accent-pink fill-accent-pink" /> for India&apos;s Next Tech Unicorns
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

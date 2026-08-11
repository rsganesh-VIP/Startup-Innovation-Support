'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Compass, Rocket, Users, FolderPlus, Bell, ShieldCheck, User, LogIn, Menu, X } from 'lucide-react';
import { MOCK_CURRENT_USER, MOCK_NOTIFICATIONS } from '@/lib/mockData';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const unreadNotifications = MOCK_NOTIFICATIONS.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-50 w-full glass-card border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-sunrise p-0.5 flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-background rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-accent-orange group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-xl tracking-tight text-white">Start<span className="text-gradient">Sync</span></span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent-orange/20 text-accent-orange border border-accent-orange/30 font-medium">STUDENT V1.0</span>
            </div>
            <p className="text-[11px] text-gray-400 font-normal">Where Ideas Meet Builders</p>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-surface/60 p-1.5 rounded-2xl border border-border/40">
          <Link 
            href="/dashboard/discover" 
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-gray-300 hover:text-white hover:bg-surfaceHover transition-colors"
          >
            <Compass className="w-4 h-4 text-accent-pink" />
            Discover Ideas
          </Link>
          
          <Link 
            href="/dashboard/builders" 
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-gray-300 hover:text-white hover:bg-surfaceHover transition-colors"
          >
            <Users className="w-4 h-4 text-accent-purple" />
            Find Builders
          </Link>

          <Link 
            href="/dashboard/workbench/proj_101" 
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-gray-300 hover:text-white hover:bg-surfaceHover transition-colors"
          >
            <Rocket className="w-4 h-4 text-accent-orange" />
            AI Workbench
          </Link>
        </nav>

        {/* Actions & Profile */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/dashboard/projects/create"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sunrise text-white text-sm font-semibold hover:opacity-90 shadow-md shadow-orange-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <FolderPlus className="w-4 h-4" />
            Post Idea
          </Link>

          <Link
            href="/dashboard/notifications"
            className="relative p-2.5 rounded-xl bg-surface hover:bg-surfaceHover border border-border text-gray-300 hover:text-white transition-colors"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadNotifications > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent-pink text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                {unreadNotifications}
              </span>
            )}
          </Link>

          <Link
            href="/dashboard/profile"
            className="flex items-center gap-2 p-1.5 pr-3 rounded-xl bg-surface hover:bg-surfaceHover border border-border transition-colors group"
          >
            <img 
              src={MOCK_CURRENT_USER.avatarUrl} 
              alt={MOCK_CURRENT_USER.fullName} 
              className="w-8 h-8 rounded-lg object-cover ring-2 ring-accent-orange/40"
            />
            <div className="text-left">
              <div className="flex items-center gap-1">
                <span className="text-xs font-semibold text-white">{MOCK_CURRENT_USER.fullName}</span>
                <ShieldCheck className="w-3.5 h-3.5 text-accent-emerald" />
              </div>
              <span className="text-[10px] text-gray-400 block">{MOCK_CURRENT_USER.college.split(' ')[0]}</span>
            </div>
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl bg-surface text-gray-300 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-card border-t border-border px-4 py-6 space-y-4 animate-in slide-in-from-top-4">
          <Link 
            href="/dashboard/discover" 
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-surface text-gray-200 text-sm font-medium"
          >
            <Compass className="w-5 h-5 text-accent-pink" />
            Discover Ideas
          </Link>
          <Link 
            href="/dashboard/builders" 
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-surface text-gray-200 text-sm font-medium"
          >
            <Users className="w-5 h-5 text-accent-purple" />
            Find Builders
          </Link>
          <Link 
            href="/dashboard/workbench/proj_101" 
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-surface text-gray-200 text-sm font-medium"
          >
            <Rocket className="w-5 h-5 text-accent-orange" />
            AI Workbench
          </Link>
          <Link 
            href="/dashboard/projects/create" 
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sunrise text-white text-sm font-bold shadow-lg"
          >
            <FolderPlus className="w-5 h-5" />
            Post Your Idea
          </Link>
          <div className="pt-2 border-t border-border/50 flex items-center justify-between">
            <Link 
              href="/dashboard/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2"
            >
              <img src={MOCK_CURRENT_USER.avatarUrl} alt="Avatar" className="w-8 h-8 rounded-lg" />
              <span className="text-sm font-medium text-white">{MOCK_CURRENT_USER.fullName}</span>
            </Link>
            <Link href="/auth/login" className="text-xs text-accent-orange font-medium flex items-center gap-1">
              <LogIn className="w-3.5 h-3.5" /> Switch Account
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Bell, CheckCircle2, UserPlus, Cpu, MessageSquare, ChevronRight, ShieldCheck } from 'lucide-react';
import { MOCK_NOTIFICATIONS } from '@/lib/mockData';
import { Notification } from '@/types/database';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
      
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-accent-pink">Activity Feed</span>
          <h1 className="text-3xl font-extrabold text-white mt-1">Notifications & Requests</h1>
        </div>

        <button
          onClick={markAllRead}
          className="text-xs font-bold text-accent-orange hover:underline flex items-center gap-1"
        >
          <CheckCircle2 className="w-4 h-4" /> Mark all as read
        </button>
      </div>

      <div className="space-y-4">
        {notifications.map(n => (
          <div
            key={n.id}
            className={`glass-card p-6 rounded-3xl border transition-all flex items-center justify-between ${
              n.read ? 'border-border/40 opacity-80' : 'border-accent-orange/40 bg-sunrise-gradient/5'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-accent-orange/15 text-accent-orange flex items-center justify-center font-bold shrink-0">
                {n.type === 'collab_request' ? <UserPlus className="w-5 h-5" /> : <Cpu className="w-5 h-5 text-accent-purple" />}
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{n.title}</h3>
                <p className="text-xs text-gray-300 mt-0.5">{n.message}</p>
                <p className="text-[10px] text-gray-500 mt-1">{n.createdAt}</p>
              </div>
            </div>

            {n.linkUrl && (
              <Link
                href={n.linkUrl}
                className="px-4 py-2 rounded-xl bg-surface hover:bg-accent-orange text-white text-xs font-bold transition-all flex items-center gap-1 shrink-0"
              >
                View
                <ChevronRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}

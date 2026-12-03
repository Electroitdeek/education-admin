'use client';

import React from 'react';
import Link from 'next/link';
import {
  Menu,
  Search,
  Maximize2,
  MessageSquare,
  Globe,
  Sun,
  Bell,
  ChevronDown,
  Clock,
} from 'lucide-react';

export default function AppHeader() {
  return (
    <header className="h-[68px] mx-3 mt-3 px-4 md:px-5 flex items-center justify-between text-[#1a1a1a] rounded-2xl border border-white/80 bg-white/90 shadow-[0_10px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <Link href="/" className="p-2 hover:bg-[#fff1ed] rounded-xl transition" aria-label="Toggle menu" title="Toggle Sidebar">
          <Menu className="h-5 w-5" />
        </Link>

        <Link href="/" className="flex items-center gap-3 group min-w-0" title="Click to go to Dashboard">
          <div className="h-10 w-10 rounded-xl bg-[#fff1ed] border border-[#ffd5cb] flex items-center justify-center p-1 shadow-sm group-hover:scale-105 transition shrink-0">
            <svg viewBox="0 0 100 100" className="h-8 w-8">
              <circle cx="50" cy="50" r="45" fill="#fe4f29" opacity="0.12" />
              <path
                d="M50 15L53 25L50 22L47 25Z M30 22L38 29L35 27L33 30Z M70 22L67 30L65 27L62 29Z M20 37L29 41L27 39L26 43Z M80 37L74 43L73 39L71 41Z"
                fill="#fe4f29"
              />
              <circle cx="50" cy="52" r="18" fill="#fe4f29" />
              <path
                d="M32 60C38 52 46 56 50 62C54 56 62 52 68 60C62 66 54 66 50 64C46 66 38 66 32 60Z"
                fill="#2563eb"
              />
              <path
                d="M40 64C45 58 50 60 50 64C50 60 55 58 60 64C55 68 50 68 50 66C50 68 45 68 40 64Z"
                fill="#1d4ed8"
              />
            </svg>
          </div>

          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#fe4f29]">EINOPAS ERP</p>
            <span className="block font-bold tracking-tight text-xs md:text-sm text-[#1a1a1a] truncate group-hover:text-[#fe4f29] transition">
              Electro Institute of Nursing and Paramedical Sciences
            </span>
          </div>
        </Link>
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        <button className="p-2 hover:bg-slate-100 rounded-xl transition text-slate-600">
          <Search className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#fff1ed] hover:bg-[#ffd5cb]/50 border border-[#ffd5cb] rounded-xl text-xs font-semibold tracking-wide cursor-pointer text-[#c9341c]">
          <Clock className="h-3.5 w-3.5" />
          <span>2025-26</span>
        </div>

        <button
          onClick={() => {
            if (typeof document !== 'undefined') {
              if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen().catch(() => {});
              } else {
                document.exitFullscreen().catch(() => {});
              }
            }
          }}
          className="p-2 hover:bg-slate-100 rounded-xl transition text-slate-600"
          title="Toggle Fullscreen"
        >
          <Maximize2 className="h-4 w-4" />
        </button>

        <div className="relative cursor-pointer p-2 hover:bg-slate-100 rounded-xl transition">
          <MessageSquare className="h-4 w-4 text-slate-600" />
          <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-rose-500 text-[10px] font-bold flex items-center justify-center text-white ring-1 ring-white">
            0
          </span>
        </div>

        <div className="flex items-center gap-1 text-xs px-2.5 py-1.5 hover:bg-slate-100 rounded-xl cursor-pointer text-slate-600">
          <Globe className="h-3.5 w-3.5" />
          <span className="font-semibold">EN</span>
          <ChevronDown className="h-3 w-3 opacity-75" />
        </div>

        <button className="p-2 hover:bg-slate-100 rounded-xl transition text-[#fe4f29]">
          <Sun className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 hover:bg-[#fff1ed] hover:border-[#ffd5cb] px-2.5 py-1.5 rounded-full cursor-pointer transition">
          <div className="h-6 w-6 rounded-full bg-[#fe4f29] text-white flex items-center justify-center text-[10px] font-bold">
            A
          </div>
          <span className="text-xs font-semibold">Super Admin</span>
        </div>

        <button className="p-2 hover:bg-slate-100 rounded-xl transition text-slate-600">
          <Bell className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}

"use client";

import { useStore } from "@/store/useStore";
import { Bell, Coins } from "lucide-react";
import Link from "next/link";

export default function Header() {
  const { user } = useStore();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-strong border-b border-black/[0.04]">
      <div className="flex h-[56px] items-center justify-between px-4 max-w-screen-md mx-auto">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="relative flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-600 shadow-md shadow-emerald-500/15">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <path d="M9 17V7h4a3 3 0 0 1 0 6H9" />
            </svg>
          </div>
          <div>
            <h1 className="text-[15px] font-extrabold text-slate-900 tracking-tight leading-none">
              Spot<span className="text-emerald-600">Share</span>
            </h1>
            <p className="text-[9px] text-slate-400 font-medium mt-[2px] tracking-wide">
              Find parking instantly
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href="/wallet"
            className="flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200/50 pl-2.5 pr-3 py-[6px] hover:bg-amber-100/60 transition-all active:scale-[0.97]"
          >
            <div className="flex items-center justify-center h-[20px] w-[20px] rounded-full bg-gradient-to-br from-amber-400 to-amber-500 shadow-sm">
              <Coins size={10} className="text-white" />
            </div>
            <span className="text-[13px] font-bold text-amber-700 tabular-nums">
              {user.coins.toLocaleString()}
            </span>
          </Link>

          <button className="relative flex items-center justify-center h-[36px] w-[36px] rounded-full hover:bg-slate-100/80 transition-colors active:scale-[0.95]">
            <Bell size={18} className="text-slate-500" />
            <span className="absolute top-[6px] right-[7px] h-[7px] w-[7px] rounded-full bg-rose-500 ring-2 ring-white" />
          </button>
        </div>
      </div>
    </header>
  );
}

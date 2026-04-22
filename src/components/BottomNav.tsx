"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Map, ParkingCircle, Wallet, Trophy, User } from "lucide-react";

const navItems = [
  { href: "/", icon: Map, label: "Map" },
  { href: "/list-spot", icon: ParkingCircle, label: "List" },
  { href: "/wallet", icon: Wallet, label: "Wallet" },
  { href: "/leaderboard", icon: Trophy, label: "Ranks" },
  { href: "/profile", icon: User, label: "Profile" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-strong border-t border-black/[0.06]">
      <div className="flex items-stretch justify-around max-w-screen-md mx-auto h-[64px] px-1">
        {navItems.map(({ href, icon: Icon, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`relative flex flex-col items-center justify-center gap-[2px] flex-1 transition-all duration-200 active:scale-[0.92] ${
                active ? "text-emerald-600" : "text-slate-400"
              }`}
            >
              {active && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 h-[2.5px] w-[28px] rounded-b-full bg-emerald-500" />
              )}
              <div
                className={`flex items-center justify-center h-[28px] w-[28px] rounded-[8px] transition-all duration-200 ${
                  active ? "bg-emerald-50" : ""
                }`}
              >
                <Icon size={20} strokeWidth={active ? 2.2 : 1.5} />
              </div>
              <span
                className={`text-[10px] leading-none ${
                  active ? "font-bold" : "font-medium"
                }`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}

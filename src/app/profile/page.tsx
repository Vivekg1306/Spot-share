"use client";

import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useStore } from "@/store/useStore";
import { motion } from "framer-motion";
import {
  ParkingCircle, Search, Coins, Flame, Calendar, Settings,
  HelpCircle, LogOut, ChevronRight, Share2, Bell, Shield, Star, Trophy, Info
} from "lucide-react";

export default function ProfilePage() {
  const { user } = useStore();

  const stats = [
    { icon: ParkingCircle, label: "Shared", value: user.spotsShared, color: "text-emerald-500", bg: "bg-emerald-50" },
    { icon: Search, label: "Found", value: user.spotsFound, color: "text-blue-500", bg: "bg-blue-50" },
    { icon: Coins, label: "Coins", value: user.coins.toLocaleString(), color: "text-amber-500", bg: "bg-amber-50" },
    { icon: Flame, label: "Streak", value: `${user.streak}d`, color: "text-orange-500", bg: "bg-orange-50" },
  ];

  const menuItems = [
    { icon: Bell, label: "Notifications", desc: "Manage alerts & preferences", color: "text-blue-500" },
    { icon: Shield, label: "Privacy & Security", desc: "Account safety & data", color: "text-emerald-500" },
    { icon: Star, label: "Rate SpotShare", desc: "Help us improve the app", color: "text-amber-500" },
    { icon: Share2, label: "Invite Friends", desc: "Earn 100 coins per referral", color: "text-purple-500" },
    { icon: HelpCircle, label: "Help & Support", desc: "FAQs and contact us", color: "text-slate-500" },
    { icon: Settings, label: "Settings", desc: "App preferences & language", color: "text-slate-500" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-[56px] pb-[80px]">
      <Header />
      <div className="mx-auto max-w-lg px-4 py-5">
        {/* Avatar + Info */}
        <motion.div initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex flex-col items-center text-center mb-6">
          <div className="relative mb-3">
            <div className="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 text-white text-[26px] font-bold shadow-xl shadow-emerald-500/20 ring-4 ring-white">
              {user.avatar}
            </div>
            <div className="absolute -bottom-1 -right-1 flex h-[24px] w-[24px] items-center justify-center rounded-full bg-amber-400 text-white text-[9px] font-bold ring-[3px] ring-white shadow-md">
              #{user.rank}
            </div>
          </div>
          <h2 className="text-[20px] font-extrabold text-slate-900 tracking-tight">{user.name}</h2>
          <p className="text-[12px] text-slate-400 flex items-center gap-1.5 mt-1">
            <Calendar size={11} />
            Member since {new Date(user.joinedDate).toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
          </p>
          <div className="flex items-center gap-1.5 mt-3 rounded-full bg-amber-50 border border-amber-200/40 px-3.5 py-[5px]">
            <Trophy size={11} className="text-amber-500" />
            <span className="text-[11px] font-bold text-amber-700">Rank #{user.rank} in Andheri</span>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-2 mb-5">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div key={s.label} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.06 }}
                className="flex flex-col items-center rounded-2xl bg-white card-shadow py-3.5 px-2">
                <div className={`flex h-[28px] w-[28px] items-center justify-center rounded-xl ${s.bg} mb-1.5`}>
                  <Icon size={13} className={s.color} />
                </div>
                <span className="text-[16px] font-extrabold text-slate-900 leading-none">{s.value}</span>
                <span className="text-[9px] text-slate-400 font-medium mt-[4px]">{s.label}</span>
              </motion.div>
            );
          })}
        </div>

        {/* Badges */}
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-[15px] font-bold text-slate-900">Badges</h3>
          <span className="text-[11px] text-emerald-600 font-semibold">{user.badges.filter(b => b.earned).length}/{user.badges.length} earned</span>
        </div>
        <div className="flex gap-2.5 overflow-x-auto hide-scrollbar pb-1 mb-5">
          {user.badges.map((badge) => (
            <div key={badge.id} className={`shrink-0 flex flex-col items-center gap-1.5 rounded-2xl p-3 w-[76px] transition-all ${
              badge.earned ? "bg-white card-shadow" : "bg-slate-50 opacity-25"
            }`}>
              <span className="text-[22px]">{badge.icon}</span>
              <span className="text-[9px] font-semibold text-slate-600 text-center leading-tight">{badge.name}</span>
            </div>
          ))}
        </div>

        {/* Your Impact */}
        <motion.div initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
          className="rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 p-5 text-white mb-5"
          style={{ boxShadow: "0 8px 24px rgba(59,130,246,0.2)" }}>
          <h3 className="text-[14px] font-bold mb-3">Your Impact</h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { val: "14h", label: "Time saved for others" },
              { val: "3.2", label: "kg CO₂ reduced" },
              { val: "47", label: "Drivers helped" },
            ].map((d) => (
              <div key={d.label} className="text-center rounded-xl bg-white/10 py-3 px-1.5">
                <p className="text-[20px] font-extrabold leading-none">{d.val}</p>
                <p className="text-[8px] text-blue-200 mt-[4px] font-medium leading-tight">{d.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Owner guarantee notice */}
        <div className="rounded-2xl bg-emerald-50/60 border border-emerald-100/50 p-3.5 mb-5">
          <div className="flex items-start gap-2.5">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-100 mt-0.5">
              <Info size={14} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-[12px] font-bold text-slate-800 mb-0.5">Fair Earnings Guarantee</p>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                When you list a spot, you receive <span className="font-semibold text-emerald-700">100% of the parking fee</span>. Discounts and rewards are funded by brand partners, never from your earnings.
              </p>
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="flex flex-col gap-1.5">
          {menuItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.button key={item.label} initial={{ x: -10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.04 }}
                className="w-full flex items-center gap-3.5 rounded-2xl bg-white card-shadow px-4 py-3.5 active:scale-[0.99] transition-all text-left">
                <div className={`flex h-[32px] w-[32px] items-center justify-center rounded-xl bg-slate-50`}>
                  <Icon size={16} className={item.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-slate-700">{item.label}</p>
                  <p className="text-[11px] text-slate-400 mt-[1px]">{item.desc}</p>
                </div>
                <ChevronRight size={15} className="text-slate-300" />
              </motion.button>
            );
          })}

          <button className="w-full flex items-center gap-3.5 rounded-2xl bg-white card-shadow px-4 py-3.5 active:scale-[0.99] transition-all text-left mt-2 border border-red-100/50">
            <div className="flex h-[32px] w-[32px] items-center justify-center rounded-xl bg-red-50">
              <LogOut size={16} className="text-red-500" />
            </div>
            <span className="text-[13px] font-semibold text-red-600">Log Out</span>
          </button>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}

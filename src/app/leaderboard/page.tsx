"use client";

import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { mockLeaderboard } from "@/data/mockData";
import { motion } from "framer-motion";
import { Trophy, Coins, ParkingCircle, Crown, TrendingUp, Users, Clock } from "lucide-react";

export default function LeaderboardPage() {
  const topThree = mockLeaderboard.slice(0, 3);
  const rest = mockLeaderboard.slice(3);

  const podiumOrder = [topThree[1], topThree[0], topThree[2]];
  const podiumStyles = [
    { size: 52, barH: "h-[52px]", gradFrom: "from-slate-200", gradTo: "to-slate-300", badge: "bg-slate-100 text-slate-600", ring: "ring-slate-200" },
    { size: 62, barH: "h-[68px]", gradFrom: "from-amber-300", gradTo: "to-yellow-400", badge: "bg-amber-100 text-amber-700", ring: "ring-amber-200" },
    { size: 48, barH: "h-[40px]", gradFrom: "from-amber-600", gradTo: "to-orange-500", badge: "bg-orange-100 text-orange-700", ring: "ring-orange-200" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-[56px] pb-[80px]">
      <Header />
      <div className="mx-auto max-w-lg px-4 py-5">
        {/* Page Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="flex h-[40px] w-[40px] items-center justify-center rounded-xl bg-amber-100 shadow-sm">
            <Trophy size={20} className="text-amber-600" />
          </div>
          <div>
            <h1 className="text-[18px] font-extrabold text-slate-900 tracking-tight">Leaderboard</h1>
            <p className="text-[11px] text-slate-400 font-medium">Top contributors in your area</p>
          </div>
        </div>

        {/* Community Stats */}
        <div className="grid grid-cols-3 gap-2.5 mb-6">
          {[
            { icon: ParkingCircle, value: "1,247", label: "Spots shared", color: "text-emerald-600", bg: "bg-emerald-50" },
            { icon: Users, value: "892", label: "Active users", color: "text-blue-600", bg: "bg-blue-50" },
            { icon: Clock, value: "18m", label: "Avg. saved", color: "text-amber-600", bg: "bg-amber-50" },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="rounded-2xl bg-white card-shadow p-3.5 text-center">
                <div className={`flex h-[28px] w-[28px] items-center justify-center rounded-lg ${s.bg} mx-auto mb-1.5`}>
                  <Icon size={13} className={s.color} />
                </div>
                <p className={`text-[17px] font-extrabold leading-none ${s.color}`}>{s.value}</p>
                <p className="text-[9px] text-slate-400 font-medium mt-1.5">{s.label}</p>
              </div>
            );
          })}
        </div>

        {/* Podium */}
        <motion.div initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          className="flex items-end justify-center gap-4 mb-6 px-3">
          {podiumOrder.map((entry, i) => {
            const st = podiumStyles[i];
            const isFirst = i === 1;
            return (
              <div key={entry.rank} className="flex flex-col items-center flex-1">
                {isFirst && <Crown size={20} className="text-amber-400 mb-1.5" />}
                <div className={`relative flex items-center justify-center rounded-full bg-gradient-to-b ${st.gradFrom} ${st.gradTo} text-white font-bold ring-[3px] ${st.ring} shadow-lg`}
                  style={{ width: st.size, height: st.size, fontSize: st.size * 0.28 }}>
                  {entry.avatar}
                  <span className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 flex h-[20px] w-[20px] items-center justify-center rounded-full text-[10px] font-bold shadow-md ${st.badge}`}>
                    {entry.rank}
                  </span>
                </div>
                <p className="mt-2.5 text-[12px] font-bold text-slate-700 text-center truncate w-full">{entry.name.split(" ")[0]}</p>
                <div className="flex items-center gap-[3px] mt-[3px]">
                  <Coins size={9} className="text-amber-500" />
                  <span className="text-[10px] font-bold text-amber-600 tabular-nums">{entry.coins.toLocaleString()}</span>
                </div>
                <div className={`w-full ${st.barH} mt-2 rounded-t-xl bg-gradient-to-b ${st.gradFrom} ${st.gradTo} opacity-15`} />
              </div>
            );
          })}
        </motion.div>

        {/* Remaining List */}
        <div className="flex items-center gap-1.5 mb-3">
          <TrendingUp size={13} className="text-slate-400" />
          <h3 className="text-[13px] font-bold text-slate-700">All Rankings</h3>
        </div>
        <div className="flex flex-col gap-2">
          {rest.map((entry, i) => (
            <motion.div key={entry.rank} initial={{ x: -10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.03 }}
              className={`flex items-center gap-3.5 rounded-2xl px-4 py-3.5 transition-all ${
                entry.isCurrentUser
                  ? "bg-emerald-50 border-2 border-emerald-200 card-shadow-md"
                  : "bg-white card-shadow"
              }`}>
              <span className={`flex h-[28px] w-[28px] items-center justify-center rounded-lg text-[11px] font-bold ${
                entry.isCurrentUser ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-500"
              }`}>
                {entry.rank}
              </span>
              <div className={`flex h-[36px] w-[36px] items-center justify-center rounded-full text-[12px] font-bold ${
                entry.isCurrentUser ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-600"
              }`}>
                {entry.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-slate-800 truncate">
                  {entry.name}
                  {entry.isCurrentUser && <span className="ml-1.5 text-[10px] text-emerald-600 font-bold">(You)</span>}
                </p>
                <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-[2px]">
                  <ParkingCircle size={9} /> {entry.spotsShared} spots shared
                </p>
              </div>
              <div className="flex items-center gap-[4px] shrink-0">
                <Coins size={11} className="text-amber-500" />
                <span className="text-[13px] font-bold text-slate-700 tabular-nums">{entry.coins.toLocaleString()}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}

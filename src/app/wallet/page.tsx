"use client";

import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useStore } from "@/store/useStore";
import { motion } from "framer-motion";
import {
  Coins, ArrowUpRight, ArrowDownRight, Gift, Copy, Zap, ShoppingBag,
  Crown, Shield, Sparkles, Info
} from "lucide-react";

const redeemOptions = [
  {
    icon: Zap,
    label: "Priority Alert",
    coins: 50,
    desc: "Get notified first when spots open near you",
    tag: "Most Popular",
    tagColor: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: Crown,
    label: "Boost Listing",
    coins: 80,
    desc: "Your listed spot appears at the top for 24hrs",
    tag: null,
    tagColor: "",
  },
  {
    icon: ShoppingBag,
    label: "Swiggy ₹100",
    coins: 200,
    desc: "₹100 off on Swiggy — funded by Swiggy",
    tag: "Partner Reward",
    tagColor: "bg-orange-100 text-orange-700",
  },
  {
    icon: Gift,
    label: "Amazon ₹200",
    coins: 500,
    desc: "₹200 Amazon voucher — funded by Amazon",
    tag: "Partner Reward",
    tagColor: "bg-blue-100 text-blue-700",
  },
];

export default function WalletPage() {
  const { user, transactions } = useStore();
  const earned = transactions.filter((t) => t.type === "earned").reduce((s, t) => s + t.amount, 0);
  const spent = transactions.filter((t) => t.type === "spent").reduce((s, t) => s + Math.abs(t.amount), 0);

  return (
    <div className="min-h-screen bg-slate-50 pt-[56px] pb-[80px]">
      <Header />
      <div className="mx-auto max-w-lg px-4 py-4">
        {/* Balance Card */}
        <motion.div initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          className="relative overflow-hidden rounded-[20px] bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-700 p-5 text-white mb-4"
          style={{ boxShadow: "0 8px 32px rgba(16,185,129,0.25)" }}>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/8 rounded-full" />
          <div className="absolute -bottom-8 -left-8 w-28 h-28 bg-white/5 rounded-full" />
          <div className="relative z-10">
            <div className="flex items-center gap-1.5 mb-1">
              <Coins size={14} className="text-emerald-200" />
              <span className="text-emerald-200 text-[11px] font-medium uppercase tracking-wider">Balance</span>
            </div>
            <h2 className="text-[32px] font-extrabold leading-none mb-4 tracking-tight">
              {user.coins.toLocaleString()}
              <span className="text-[14px] font-medium text-emerald-200 ml-1.5">coins</span>
            </h2>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-white/15 backdrop-blur-sm p-3">
                <div className="flex items-center gap-1 mb-0.5">
                  <ArrowUpRight size={12} className="text-emerald-300" />
                  <span className="text-[10px] text-emerald-200 font-medium">Earned</span>
                </div>
                <p className="text-[16px] font-bold tabular-nums">{earned.toLocaleString()}</p>
              </div>
              <div className="rounded-xl bg-white/15 backdrop-blur-sm p-3">
                <div className="flex items-center gap-1 mb-0.5">
                  <ArrowDownRight size={12} className="text-orange-300" />
                  <span className="text-[10px] text-emerald-200 font-medium">Spent</span>
                </div>
                <p className="text-[16px] font-bold tabular-nums">{spent.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* How Coins Work */}
        <div className="rounded-2xl bg-blue-50/60 border border-blue-100/50 p-3.5 mb-4">
          <div className="flex items-start gap-2.5">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 mt-0.5">
              <Info size={14} className="text-blue-600" />
            </div>
            <div>
              <p className="text-[12px] font-bold text-slate-800 mb-0.5">How coins work</p>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Coins give you <span className="font-semibold text-blue-600">priority access</span> & platform perks.
                Partner rewards (Swiggy, Amazon) are funded by brand partners — <span className="font-semibold text-emerald-600">spot owners always get their full price.</span> No one loses money.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2 mb-4 overflow-x-auto hide-scrollbar">
          <button className="flex items-center gap-1.5 shrink-0 rounded-xl bg-amber-50 border border-amber-200/40 px-3.5 py-2.5 text-[12px] font-semibold text-amber-700 active:scale-[0.97] transition-all">
            <Gift size={14} /> Refer & Earn 100
          </button>
          <button onClick={() => navigator.clipboard?.writeText("SPOTSHARE-VIVEK")}
            className="flex items-center gap-1.5 shrink-0 rounded-xl bg-blue-50 border border-blue-200/40 px-3.5 py-2.5 text-[12px] font-semibold text-blue-700 active:scale-[0.97] transition-all">
            <Copy size={14} /> Copy Referral Code
          </button>
        </div>

        {/* Redeem Section */}
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-[14px] font-bold text-slate-900">Redeem Coins</h3>
          <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-semibold">
            <Shield size={10} />
            Owner-safe rewards
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-5">
          {redeemOptions.map((opt, i) => {
            const Icon = opt.icon;
            const can = user.coins >= opt.coins;
            return (
              <motion.button key={opt.label} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.06 }}
                disabled={!can}
                className={`relative flex flex-col items-start rounded-2xl p-3.5 text-left transition-all card-shadow ${
                  can ? "bg-white active:scale-[0.98]" : "bg-slate-50 opacity-40"
                }`}>
                {opt.tag && (
                  <span className={`absolute top-2 right-2 rounded-md px-1.5 py-[1px] text-[7px] font-bold uppercase tracking-wider ${opt.tagColor}`}>
                    {opt.tag}
                  </span>
                )}
                <div className={`flex h-8 w-8 items-center justify-center rounded-xl mb-2 ${
                  can ? "bg-emerald-50" : "bg-slate-100"
                }`}>
                  <Icon size={16} className={can ? "text-emerald-500" : "text-slate-300"} />
                </div>
                <span className="text-[12px] font-bold text-slate-800">{opt.label}</span>
                <span className="text-[10px] text-slate-400 mb-2.5 leading-snug">{opt.desc}</span>
                <span className="flex items-center gap-1 rounded-md bg-amber-50 px-1.5 py-[2px] text-[10px] font-bold text-amber-600">
                  <Sparkles size={8} /> {opt.coins} coins
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Transactions */}
        <h3 className="text-[14px] font-bold text-slate-900 mb-2.5">Recent Activity</h3>
        <div className="flex flex-col gap-1.5">
          {transactions.map((tx, i) => (
            <motion.div key={tx.id} initial={{ x: -10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.03 }}
              className="flex items-center gap-3 rounded-2xl bg-white card-shadow px-3.5 py-3">
              <div className={`flex h-[36px] w-[36px] items-center justify-center rounded-xl text-[14px] ${
                tx.type === "earned" ? "bg-emerald-50" : tx.type === "bonus" ? "bg-amber-50" : "bg-red-50"
              }`}>
                {tx.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-medium text-slate-700 truncate">{tx.description}</p>
                <p className="text-[10px] text-slate-400">{tx.timestamp}</p>
              </div>
              <span className={`text-[13px] font-bold tabular-nums ${tx.amount > 0 ? "text-emerald-600" : "text-red-500"}`}>
                {tx.amount > 0 ? "+" : ""}{tx.amount}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}

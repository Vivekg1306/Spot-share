"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/store/useStore";
import { X, MapPin, Share2, Check, PartyPopper } from "lucide-react";

interface ImLeavingSheetProps {
  open: boolean;
  onClose: () => void;
}

const timeOptions = [
  { minutes: 2, label: "2 min", emoji: "🏃" },
  { minutes: 5, label: "5 min", emoji: "📦" },
  { minutes: 10, label: "10 min", emoji: "🚗" },
  { minutes: 15, label: "15 min", emoji: "🏬" },
];

export default function ImLeavingSheet({ open, onClose }: ImLeavingSheetProps) {
  const { isLeavingMode, startLeaving, stopLeaving } = useStore();
  const [selectedTime, setSelectedTime] = useState<number | null>(null);
  const [countdown, setCountdown] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (!isLeavingMode || countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((p) => {
        if (p <= 1) { stopLeaving(); return 0; }
        return p - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isLeavingMode, countdown, stopLeaving]);

  const handleStart = () => {
    if (!selectedTime) return;
    startLeaving(selectedTime);
    setCountdown(selectedTime * 60);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2500);
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;
  const progress = countdown / ((selectedTime ?? 5) * 60);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-[70] rounded-t-[28px] bg-white"
            style={{ boxShadow: "0 -8px 40px rgba(0,0,0,0.12)" }}
          >
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-[4px] rounded-full bg-slate-200" />
            </div>

            <div className="px-5 pt-2 pb-8 max-w-screen-md mx-auto">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h2 className="text-[18px] font-extrabold text-slate-900 tracking-tight">
                    {isLeavingMode ? "Broadcasting..." : "I'm Leaving!"}
                  </h2>
                  <p className="text-[12px] text-slate-400 mt-0.5">
                    {isLeavingMode ? "Nearby drivers are coming" : "Help someone find parking"}
                  </p>
                </div>
                <button onClick={onClose} className="rounded-full bg-slate-100 p-2 hover:bg-slate-200 transition-colors active:scale-[0.92]">
                  <X size={16} className="text-slate-500" />
                </button>
              </div>

              <AnimatePresence mode="wait">
                {showSuccess && (
                  <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="mb-5 flex flex-col items-center gap-2 rounded-2xl bg-emerald-50 p-5">
                    <PartyPopper size={32} className="text-emerald-500" />
                    <p className="text-[15px] font-extrabold text-emerald-700">+10 Coins!</p>
                    <p className="text-[12px] text-emerald-600/70">Nearby drivers notified</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {isLeavingMode ? (
                <div className="flex flex-col items-center gap-5">
                  <div className="relative">
                    <svg className="h-[140px] w-[140px] -rotate-90" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="52" fill="none" stroke="#f1f5f9" strokeWidth="8" />
                      <circle cx="60" cy="60" r="52" fill="none" stroke="url(#timerGrad)" strokeWidth="8" strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 52} strokeDashoffset={2 * Math.PI * 52 * (1 - progress)} className="transition-all duration-1000" />
                      <defs><linearGradient id="timerGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#10b981" /><stop offset="100%" stopColor="#34d399" /></linearGradient></defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-[28px] font-extrabold text-slate-900 tabular-nums">{formatTime(countdown)}</span>
                      <span className="text-[10px] text-slate-400 font-medium mt-0.5">remaining</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2">
                    <MapPin size={12} className="text-emerald-500" />
                    <span className="text-[12px] text-emerald-700 font-medium">Broadcasting to nearby drivers</span>
                  </div>

                  <div className="flex gap-2.5 w-full">
                    <button onClick={() => { navigator.share?.({ title: "SpotShare", text: `Parking available in ${selectedTime}m!`, url: window.location.href }).catch(() => {}); }}
                      className="flex-1 flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white py-3 text-[13px] font-semibold text-slate-700 active:scale-[0.98] transition-all">
                      <Share2 size={14} /> Share
                    </button>
                    <button onClick={() => { stopLeaving(); setCountdown(0); setSelectedTime(null); }}
                      className="flex-1 rounded-2xl bg-red-50 border border-red-200/50 py-3 text-[13px] font-semibold text-red-600 active:scale-[0.98] transition-all">
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-4 gap-2 mb-5">
                    {timeOptions.map((opt) => (
                      <button key={opt.minutes} onClick={() => setSelectedTime(opt.minutes)}
                        className={`flex flex-col items-center gap-1 rounded-2xl border-2 py-4 transition-all duration-150 ${
                          selectedTime === opt.minutes
                            ? "border-emerald-500 bg-emerald-50/80 shadow-md shadow-emerald-100"
                            : "border-slate-100 bg-white hover:border-slate-200"
                        }`}>
                        <span className="text-xl">{opt.emoji}</span>
                        <span className={`text-[14px] font-extrabold ${selectedTime === opt.minutes ? "text-emerald-700" : "text-slate-700"}`}>{opt.label}</span>
                      </button>
                    ))}
                  </div>
                  <button onClick={handleStart} disabled={!selectedTime}
                    className={`w-full rounded-2xl py-3.5 text-[14px] font-bold transition-all ${
                      selectedTime
                        ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 active:scale-[0.98]"
                        : "bg-slate-100 text-slate-400 cursor-not-allowed"
                    }`}>
                    <span className="flex items-center justify-center gap-2">
                      <Check size={16} /> Notify Drivers & Earn 10 Coins
                    </span>
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

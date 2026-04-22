"use client";

import { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { useStore } from "@/store/useStore";
import { CITY_CENTERS } from "@/data/mockData";
import { ParkingSpot } from "@/types";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import SpotCard from "@/components/SpotCard";
import SpotDetailSheet from "@/components/SpotDetailSheet";
import ImLeavingSheet from "@/components/ImLeavingSheet";
import { Search, Car, ChevronUp, ChevronDown, LogOut, Locate, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const MapView = dynamic(() => import("@/components/MapView"), { ssr: false });

const filters = [
  { key: "all" as const, label: "All Spots" },
  { key: "available" as const, label: "Open Now" },
  { key: "leaving_soon" as const, label: "Leaving Soon" },
  { key: "private" as const, label: "Private" },
];

export default function HomePage() {
  const { spots, filterType, setFilterType, searchQuery, setSearchQuery } = useStore();
  const [selectedSpot, setSelectedSpot] = useState<ParkingSpot | null>(null);
  const [showLeaving, setShowLeaving] = useState(false);
  const [listExpanded, setListExpanded] = useState(false);
  const [currentCity] = useState("mumbai");

  const center = CITY_CENTERS[currentCity];

  const filtered = useMemo(() => {
    let result = spots;
    if (filterType !== "all") {
      if (filterType === "private") result = result.filter((s) => s.type === "private");
      else result = result.filter((s) => s.status === filterType);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter((s) => s.label.toLowerCase().includes(q) || s.address.toLowerCase().includes(q));
    }
    return result;
  }, [spots, filterType, searchQuery]);

  const availableCount = spots.filter((s) => s.status === "available").length;
  const leavingCount = spots.filter((s) => s.status === "leaving_soon").length;

  const filterCounts: Record<string, number> = {
    all: spots.length,
    available: availableCount,
    leaving_soon: leavingCount,
    private: spots.filter((s) => s.type === "private").length,
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-slate-100">
      <Header />

      <div className="absolute inset-0 pt-[56px] pb-[64px]">
        <MapView center={center} onSpotSelect={setSelectedSpot} />

        {/* Search Bar */}
        <div className="absolute left-3 right-3 z-10" style={{ top: "12px" }}>
          <div className="flex items-center gap-2.5 rounded-2xl bg-white/95 backdrop-blur-md card-shadow-md border border-white/80 px-4 py-3">
            <Search size={18} className="text-slate-400 shrink-0" />
            <input
              type="text"
              placeholder="Search parking near you..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent text-[14px] text-slate-800 outline-none placeholder:text-slate-400 font-medium"
            />
            <button className="shrink-0 flex items-center justify-center h-[32px] w-[32px] rounded-xl bg-emerald-500 text-white hover:bg-emerald-600 transition-colors active:scale-[0.92] shadow-sm">
              <Locate size={15} strokeWidth={2.5} />
            </button>
          </div>

          {/* Filter Pills */}
          <div className="flex gap-2 mt-2.5 overflow-x-auto hide-scrollbar px-0.5">
            {filters.map((f) => {
              const active = filterType === f.key;
              const count = filterCounts[f.key];
              return (
                <button key={f.key} onClick={() => setFilterType(f.key)}
                  className={`shrink-0 flex items-center gap-1.5 rounded-full px-3.5 py-[7px] text-[12px] font-semibold transition-all duration-200 ${
                    active
                      ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20"
                      : "bg-white/90 text-slate-600 card-shadow border border-white/60 backdrop-blur-sm"
                  }`}>
                  {f.label}
                  <span className={`text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center ${
                    active ? "bg-white/20 text-white/90" : "bg-slate-100 text-slate-400"
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Stats (right side) */}
        <div className="absolute right-3 z-10 flex flex-col gap-2" style={{ top: "120px" }}>
          <div className="rounded-2xl bg-white/90 backdrop-blur-md card-shadow-md px-3 py-2.5 text-center min-w-[48px]">
            <p className="text-[16px] font-extrabold text-emerald-600 leading-none">{availableCount}</p>
            <p className="text-[8px] text-slate-400 font-bold mt-[3px] uppercase tracking-wider">Open</p>
          </div>
          <div className="rounded-2xl bg-white/90 backdrop-blur-md card-shadow-md px-3 py-2.5 text-center min-w-[48px]">
            <p className="text-[16px] font-extrabold text-amber-500 leading-none">{leavingCount}</p>
            <p className="text-[8px] text-slate-400 font-bold mt-[3px] uppercase tracking-wider">Soon</p>
          </div>
        </div>

        {/* FAB - I'm Leaving */}
        <motion.button whileTap={{ scale: 0.95 }} onClick={() => setShowLeaving(true)}
          className="absolute left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 pl-4 pr-5 py-3 text-white font-bold text-[13px]"
          style={{ bottom: "20px", boxShadow: "0 4px 24px rgba(245,158,11,0.4), 0 1px 3px rgba(0,0,0,0.1)" }}>
          <div className="flex items-center justify-center h-[26px] w-[26px] rounded-full bg-white/25">
            <LogOut size={13} />
          </div>
          I&apos;m Leaving!
          <Sparkles size={12} className="text-amber-200" />
        </motion.button>

        {/* Bottom Spot List Panel */}
        <motion.div
          animate={{ height: listExpanded ? "50%" : 52 }}
          transition={{ type: "spring", damping: 28, stiffness: 300 }}
          className="absolute bottom-0 left-0 right-0 z-10 rounded-t-[24px] bg-white overflow-hidden"
          style={{ boxShadow: "0 -4px 24px rgba(0,0,0,0.08)" }}>

          <button onClick={() => setListExpanded(!listExpanded)} className="w-full flex flex-col items-center px-5 pt-2 pb-2">
            <div className="w-10 h-[4px] rounded-full bg-slate-200 mb-2" />
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-2">
                <span className="text-[15px] font-extrabold text-slate-800">{filtered.length}</span>
                <span className="text-[12px] text-slate-400 font-medium">spots nearby</span>
              </div>
              <div className="flex items-center gap-1 text-slate-400">
                <span className="text-[11px] font-medium">{listExpanded ? "Close" : "View all"}</span>
                {listExpanded ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
              </div>
            </div>
          </button>

          <AnimatePresence>
            {listExpanded && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="px-4 pb-4 overflow-y-auto hide-scrollbar" style={{ maxHeight: "calc(50vh - 56px)" }}>
                <div className="flex flex-col gap-2.5">
                  {filtered.map((spot, i) => (
                    <SpotCard key={spot.id} spot={spot} onSelect={setSelectedSpot} index={i} />
                  ))}
                  {filtered.length === 0 && (
                    <div className="flex flex-col items-center py-12 text-slate-300">
                      <Car size={36} strokeWidth={1.2} />
                      <p className="text-[13px] mt-3 text-slate-400 font-medium">No spots match your filters</p>
                      <button onClick={() => setFilterType("all")} className="mt-2 text-[12px] text-emerald-600 font-semibold">
                        Clear filters
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <BottomNav />
      <SpotDetailSheet spot={selectedSpot} onClose={() => setSelectedSpot(null)} />
      <ImLeavingSheet open={showLeaving} onClose={() => setShowLeaving(false)} />
    </div>
  );
}

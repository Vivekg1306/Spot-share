"use client";

import { ParkingSpot } from "@/types";
import { Star, Navigation, Clock, ChevronRight, Shield } from "lucide-react";
import { motion } from "framer-motion";

interface SpotCardProps {
  spot: ParkingSpot;
  onSelect: (spot: ParkingSpot) => void;
  index: number;
}

const statusConfig = {
  available: { dot: "bg-emerald-500", label: "Available", text: "text-emerald-700", bg: "bg-emerald-50", border: "border-l-emerald-500" },
  leaving_soon: { dot: "bg-amber-400", label: "Leaving", text: "text-amber-700", bg: "bg-amber-50", border: "border-l-amber-400" },
  occupied: { dot: "bg-slate-300", label: "Occupied", text: "text-slate-500", bg: "bg-slate-50", border: "border-l-slate-300" },
};

export default function SpotCard({ spot, onSelect, index }: SpotCardProps) {
  const st = statusConfig[spot.status];

  return (
    <motion.button
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.25 }}
      onClick={() => onSelect(spot)}
      disabled={spot.status === "occupied"}
      className={`group w-full rounded-2xl bg-white border-l-[3px] ${st.border} p-4 text-left transition-all duration-200 card-shadow ${
        spot.status === "occupied"
          ? "opacity-25 cursor-default"
          : "hover:card-shadow-md active:scale-[0.98]"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="flex-1 min-w-0">
          {/* Title Row */}
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <h3 className="text-[14px] font-bold text-slate-800 truncate leading-tight">
                {spot.label}
              </h3>
              <p className="text-[11px] text-slate-400 truncate mt-[3px]">{spot.address}</p>
            </div>
            <div className="shrink-0 text-right">
              {spot.price > 0 ? (
                <div className="text-slate-800">
                  <span className="text-[10px]">₹</span>
                  <span className="text-[16px] font-extrabold tabular-nums">{spot.price}</span>
                  <span className="text-[9px] text-slate-400 ml-[1px]">/hr</span>
                </div>
              ) : (
                <span className="inline-block rounded-lg bg-emerald-500 px-2.5 py-[3px] text-[9px] font-bold text-white uppercase tracking-wide">
                  Free
                </span>
              )}
            </div>
          </div>

          {/* Bottom Meta Row */}
          <div className="flex items-center gap-3 mt-2.5 text-[11px] text-slate-400">
            <span className="flex items-center gap-[3px]">
              <Star size={10} className="text-amber-400 fill-amber-400" />
              <span className="font-semibold text-slate-600">{spot.rating}</span>
              <span className="text-[9px]">({spot.totalRatings})</span>
            </span>
            <span className="h-[3px] w-[3px] rounded-full bg-slate-200" />
            <span className="flex items-center gap-[3px]">
              <Navigation size={9} className="text-blue-400" />
              {spot.distance}km
            </span>
            {spot.owner && (
              <>
                <span className="h-[3px] w-[3px] rounded-full bg-slate-200" />
                <span className="flex items-center gap-[3px] text-blue-500">
                  <Shield size={8} />
                  <span className="text-[10px] font-medium">Verified</span>
                </span>
              </>
            )}
            {spot.leavingIn && spot.status === "leaving_soon" && (
              <>
                <span className="h-[3px] w-[3px] rounded-full bg-slate-200" />
                <span className="flex items-center gap-[3px] text-amber-600 font-semibold">
                  <Clock size={9} />
                  {spot.leavingIn}m left
                </span>
              </>
            )}
            <span className="ml-auto">
              {spot.status !== "occupied" && (
                <ChevronRight size={15} className="text-slate-300 group-hover:text-emerald-400 transition-colors" />
              )}
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}

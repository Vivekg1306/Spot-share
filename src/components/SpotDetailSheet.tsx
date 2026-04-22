"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ParkingSpot } from "@/types";
import { useStore } from "@/store/useStore";
import { X, Star, Navigation, IndianRupee, Clock, Shield, MapPin, ExternalLink, Zap, Info } from "lucide-react";

interface SpotDetailSheetProps {
  spot: ParkingSpot | null;
  onClose: () => void;
}

export default function SpotDetailSheet({ spot, onClose }: SpotDetailSheetProps) {
  const { claimSpot, spendCoins } = useStore();

  if (!spot) return null;

  const handleClaim = () => {
    claimSpot(spot.id);
    if (spot.price > 0) spendCoins(spot.price, `Parked at ${spot.label}`);
    onClose();
  };

  const handleNavigate = () => {
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${spot.lat},${spot.lng}`, "_blank");
  };

  return (
    <AnimatePresence>
      {spot && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-[70] rounded-t-[28px] bg-white max-h-[85vh] overflow-y-auto hide-scrollbar"
            style={{ boxShadow: "0 -8px 40px rgba(0,0,0,0.12)" }}
          >
            <div className="sticky top-0 bg-white z-10 flex justify-center pt-3 pb-1">
              <div className="w-10 h-[4px] rounded-full bg-slate-200" />
            </div>

            <div className="px-5 pt-2 pb-8 max-w-screen-md mx-auto">
              {/* Header */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-[3px] text-[10px] font-bold ${
                      spot.status === "available" ? "bg-emerald-100 text-emerald-700"
                        : spot.status === "leaving_soon" ? "bg-amber-100 text-amber-700"
                        : "bg-slate-100 text-slate-500"
                    }`}>
                      <span className={`h-[5px] w-[5px] rounded-full ${
                        spot.status === "available" ? "bg-emerald-500"
                          : spot.status === "leaving_soon" ? "bg-amber-500" : "bg-slate-400"
                      }`} />
                      {spot.status === "leaving_soon" ? `Leaving in ${spot.leavingIn}m`
                        : spot.status === "available" ? "Available" : "Occupied"}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium capitalize">{spot.type}</span>
                  </div>
                  <h2 className="text-[18px] font-extrabold text-slate-900 leading-tight tracking-tight">
                    {spot.label}
                  </h2>
                  <p className="text-[12px] text-slate-400 flex items-center gap-1 mt-1">
                    <MapPin size={11} />
                    {spot.address}
                  </p>
                </div>
                <button onClick={onClose} className="shrink-0 rounded-full bg-slate-100 p-2 hover:bg-slate-200 transition-colors active:scale-[0.92]">
                  <X size={16} className="text-slate-500" />
                </button>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                {[
                  { icon: <Star size={15} className="text-amber-400 fill-amber-400" />, value: spot.rating, sub: `${spot.totalRatings} reviews` },
                  { icon: <Navigation size={14} className="text-blue-500" />, value: `${spot.distance}km`, sub: "Distance" },
                  { icon: spot.price > 0 ? <IndianRupee size={14} className="text-slate-700" /> : null, value: spot.price > 0 ? `₹${spot.price}` : "Free", sub: spot.price > 0 ? "per hour" : "Community spot" },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center rounded-2xl bg-slate-50/80 py-3.5 px-2">
                    <div className="flex items-center gap-1 mb-0.5">
                      {item.icon}
                      <span className="text-[16px] font-extrabold text-slate-900">{item.value}</span>
                    </div>
                    <span className="text-[9px] text-slate-400 font-medium">{item.sub}</span>
                  </div>
                ))}
              </div>

              {/* Owner Info — with guaranteed full price */}
              {spot.owner && (
                <div className="flex items-center gap-3 rounded-2xl bg-blue-50/60 px-4 py-3 mb-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 text-white text-[12px] font-bold">
                    {spot.owner.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-slate-800">Listed by {spot.owner}</p>
                    <p className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Shield size={9} className="text-blue-500" /> Verified owner
                    </p>
                  </div>
                  {spot.price > 0 && (
                    <div className="shrink-0 text-right">
                      <p className="text-[11px] font-bold text-emerald-600">₹{spot.price}/hr</p>
                      <p className="text-[8px] text-slate-400">goes to owner</p>
                    </div>
                  )}
                </div>
              )}

              {/* Leaving timer */}
              {spot.leavingIn && (
                <div className="flex items-center gap-3 rounded-2xl bg-amber-50/60 px-4 py-3 mb-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100">
                    <Clock size={16} className="text-amber-600" />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-amber-800">Leaving in {spot.leavingIn} min</p>
                    <p className="text-[11px] text-amber-600/70">Claim now to get notified</p>
                  </div>
                </div>
              )}

              {/* Fair pricing note */}
              {spot.price > 0 && (
                <div className="flex items-start gap-2 rounded-xl bg-emerald-50/60 border border-emerald-100/60 px-3.5 py-2.5 mb-3">
                  <Info size={13} className="text-emerald-500 shrink-0 mt-[1px]" />
                  <p className="text-[10px] text-slate-600 leading-relaxed">
                    <span className="font-semibold text-emerald-700">100% of ₹{spot.price}/hr goes to the spot owner.</span> SpotShare does not cut into owner earnings. Coins give you priority access — they never reduce owner payments.
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2.5 mt-2">
                <button onClick={handleNavigate} className="flex-1 flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white py-3.5 text-[13px] font-semibold text-slate-700 hover:bg-slate-50 active:scale-[0.98] transition-all">
                  <ExternalLink size={15} /> Navigate
                </button>
                {spot.status !== "occupied" && (
                  <button onClick={handleClaim} className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 py-3.5 text-[13px] font-bold text-white shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 active:scale-[0.97] transition-all">
                    <Zap size={14} /> {spot.status === "leaving_soon" ? "Claim Spot" : "Book Now"}
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

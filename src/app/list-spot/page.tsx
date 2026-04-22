"use client";

import { useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useStore } from "@/store/useStore";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home, Building2, Car, Store, IndianRupee, MapPin, Camera,
  Shield, Wifi, Lightbulb, Umbrella, Check, ChevronRight, ChevronLeft,
  PartyPopper, Plus, Info
} from "lucide-react";

const spotTypes = [
  { key: "driveway", label: "Driveway", icon: Home, desc: "Home parking" },
  { key: "society", label: "Society", icon: Building2, desc: "Residential" },
  { key: "garage", label: "Garage", icon: Car, desc: "Private garage" },
  { key: "commercial", label: "Commercial", icon: Store, desc: "Shop / Office" },
];

const amenityOptions = [
  { key: "covered", label: "Covered Parking", icon: Umbrella },
  { key: "cctv", label: "CCTV Surveillance", icon: Shield },
  { key: "ev_charging", label: "EV Charging", icon: Lightbulb },
  { key: "security", label: "Security Guard", icon: Shield },
  { key: "wifi", label: "WiFi Available", icon: Wifi },
];

export default function ListSpotPage() {
  const { addCoins } = useStore();
  const [step, setStep] = useState(1);
  const [spotType, setSpotType] = useState("");
  const [title, setTitle] = useState("");
  const [address, setAddress] = useState("");
  const [price, setPrice] = useState("");
  const [fromTime, setFromTime] = useState("09:00");
  const [toTime, setToTime] = useState("18:00");
  const [amenities, setAmenities] = useState<string[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  const toggleAmenity = (key: string) => setAmenities((p) => p.includes(key) ? p.filter((a) => a !== key) : [...p, key]);

  const handleSubmit = () => { addCoins(50, "Listed a new parking spot!"); setShowSuccess(true); };

  const resetForm = () => { setStep(1); setSpotType(""); setTitle(""); setAddress(""); setPrice(""); setAmenities([]); setShowSuccess(false); };

  return (
    <div className="min-h-screen bg-slate-50 pt-[56px] pb-[80px]">
      <Header />
      <div className="mx-auto max-w-lg px-4 py-5">
        <AnimatePresence mode="wait">
          {showSuccess ? (
            <motion.div key="success" initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center text-center py-16">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1 }}
                className="mb-5 flex h-[80px] w-[80px] items-center justify-center rounded-full bg-emerald-100 shadow-lg shadow-emerald-100">
                <PartyPopper size={40} className="text-emerald-500" />
              </motion.div>
              <h2 className="text-[20px] font-extrabold text-slate-900 mb-1.5">Spot Listed Successfully!</h2>
              <p className="text-[13px] text-slate-400 mb-4 max-w-[240px] leading-relaxed">
                Your spot is now live. You&apos;ll receive <span className="font-semibold text-emerald-600">100% of every booking fee</span> directly.
              </p>
              <div className="flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200/40 px-5 py-2.5 mb-8">
                <span className="text-[20px] font-extrabold text-amber-600">+50</span>
                <span className="text-[13px] text-amber-500 font-medium">listing bonus coins!</span>
              </div>
              <button onClick={resetForm} className="flex items-center gap-2 rounded-2xl bg-emerald-500 px-7 py-3.5 text-white font-bold shadow-lg shadow-emerald-500/20 active:scale-[0.97] transition-all text-[14px]">
                <Plus size={15} /> List Another Spot
              </button>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {/* Progress Header */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2.5">
                  <h1 className="text-[18px] font-extrabold text-slate-900 tracking-tight">List Your Spot</h1>
                  <span className="text-[12px] text-slate-400 font-semibold bg-slate-100 rounded-full px-2.5 py-[3px]">
                    {step} of 3
                  </span>
                </div>
                <div className="h-[5px] rounded-full bg-slate-100">
                  <motion.div className="h-full rounded-full bg-emerald-500" animate={{ width: `${(step / 3) * 100}%` }} transition={{ duration: 0.4, ease: "easeInOut" }} />
                </div>
              </div>

              {/* Owner guarantee note */}
              <div className="flex items-start gap-2.5 rounded-2xl bg-emerald-50/60 border border-emerald-100/50 p-3.5 mb-5">
                <Info size={15} className="text-emerald-500 shrink-0 mt-[1px]" />
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  <span className="font-bold text-emerald-700">You keep 100% of your earnings.</span> SpotShare never takes a cut from spot owners. Rewards for drivers are funded by brand partners.
                </p>
              </div>

              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div key="s1" initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -30, opacity: 0 }}>
                    <h2 className="text-[15px] font-bold text-slate-800 mb-1">What type of spot?</h2>
                    <p className="text-[12px] text-slate-400 mb-4">Select the type that best describes your parking space</p>
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {spotTypes.map((t) => {
                        const Icon = t.icon;
                        const sel = spotType === t.key;
                        return (
                          <button key={t.key} onClick={() => setSpotType(t.key)}
                            className={`flex flex-col items-center gap-2 rounded-2xl border-2 p-5 transition-all duration-200 ${
                              sel ? "border-emerald-500 bg-emerald-50/80 shadow-lg shadow-emerald-100/50" : "border-slate-100 bg-white hover:border-slate-200"
                            }`}>
                            <div className={`flex h-[40px] w-[40px] items-center justify-center rounded-xl ${
                              sel ? "bg-emerald-500 text-white" : "bg-slate-50 text-slate-400"
                            } transition-all`}>
                              <Icon size={20} />
                            </div>
                            <span className={`text-[13px] font-bold ${sel ? "text-emerald-700" : "text-slate-700"}`}>{t.label}</span>
                            <span className="text-[10px] text-slate-400">{t.desc}</span>
                          </button>
                        );
                      })}
                    </div>
                    <button onClick={() => setStep(2)} disabled={!spotType}
                      className={`w-full flex items-center justify-center gap-2 rounded-2xl py-3.5 text-[14px] font-bold transition-all ${
                        spotType ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 active:scale-[0.98]" : "bg-slate-100 text-slate-400 cursor-not-allowed"
                      }`}>
                      Continue <ChevronRight size={15} />
                    </button>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="s2" initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -30, opacity: 0 }}>
                    <h2 className="text-[15px] font-bold text-slate-800 mb-4">Spot Details</h2>
                    <div className="space-y-4 mb-6">
                      <div>
                        <label className="text-[12px] font-semibold text-slate-600 mb-1.5 block">Spot Name</label>
                        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., My Home Garage"
                          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-[14px] outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all placeholder:text-slate-300" />
                      </div>
                      <div>
                        <label className="text-[12px] font-semibold text-slate-600 mb-1.5 block">Full Address</label>
                        <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3.5 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/10 transition-all">
                          <MapPin size={15} className="text-slate-400 shrink-0" />
                          <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Street, area, city"
                            className="flex-1 bg-transparent text-[14px] outline-none placeholder:text-slate-300" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[12px] font-semibold text-slate-600 mb-1.5 block">Price per Hour</label>
                          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3.5 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/10 transition-all">
                            <IndianRupee size={14} className="text-slate-400" />
                            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="0 = Free"
                              className="flex-1 bg-transparent text-[14px] outline-none w-full placeholder:text-slate-300" />
                          </div>
                        </div>
                        <div>
                          <label className="text-[12px] font-semibold text-slate-600 mb-1.5 block">Available Hours</label>
                          <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-3.5">
                            <input type="time" value={fromTime} onChange={(e) => setFromTime(e.target.value)} className="text-[12px] bg-transparent outline-none w-full text-slate-700" />
                            <span className="text-slate-300 text-[11px] font-bold">to</span>
                            <input type="time" value={toTime} onChange={(e) => setToTime(e.target.value)} className="text-[12px] bg-transparent outline-none w-full text-slate-700" />
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className="text-[12px] font-semibold text-slate-600 mb-1.5 block">Photos (optional)</label>
                        <button className="w-full flex flex-col items-center gap-1.5 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 py-5 text-slate-400 hover:border-emerald-300 hover:text-emerald-500 transition-colors">
                          <Camera size={22} />
                          <span className="text-[11px] font-medium">Tap to upload photos</span>
                        </button>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => setStep(1)} className="flex items-center justify-center gap-1.5 flex-1 rounded-2xl border border-slate-200 bg-white py-3.5 text-[13px] font-semibold text-slate-600 active:scale-[0.98] transition-all">
                        <ChevronLeft size={14} /> Back
                      </button>
                      <button onClick={() => setStep(3)} disabled={!title || !address}
                        className={`flex-1 flex items-center justify-center gap-1.5 rounded-2xl py-3.5 text-[14px] font-bold transition-all ${
                          title && address ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 active:scale-[0.98]" : "bg-slate-100 text-slate-400 cursor-not-allowed"
                        }`}>
                        Continue <ChevronRight size={15} />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="s3" initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -30, opacity: 0 }}>
                    <h2 className="text-[15px] font-bold text-slate-800 mb-1">Amenities</h2>
                    <p className="text-[12px] text-slate-400 mb-4">What does your spot offer? (optional)</p>
                    <div className="flex flex-col gap-2 mb-5">
                      {amenityOptions.map((a) => {
                        const Icon = a.icon;
                        const sel = amenities.includes(a.key);
                        return (
                          <button key={a.key} onClick={() => toggleAmenity(a.key)}
                            className={`w-full flex items-center gap-3.5 rounded-xl border-2 px-4 py-3.5 transition-all duration-200 ${
                              sel ? "border-emerald-500 bg-emerald-50/80" : "border-slate-100 bg-white hover:border-slate-200"
                            }`}>
                            <div className={`flex h-[30px] w-[30px] items-center justify-center rounded-lg transition-all ${
                              sel ? "bg-emerald-500 text-white" : "bg-slate-50 text-slate-400"
                            }`}>
                              <Icon size={14} />
                            </div>
                            <span className={`flex-1 text-left text-[13px] font-semibold ${sel ? "text-emerald-700" : "text-slate-700"}`}>{a.label}</span>
                            {sel && (
                              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500">
                                <Check size={11} className="text-white" />
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Summary Card */}
                    <div className="rounded-2xl bg-white border border-slate-100 card-shadow p-4 mb-5">
                      <h3 className="text-[13px] font-bold text-slate-800 mb-3">Listing Summary</h3>
                      <div className="space-y-2.5 text-[13px]">
                        {[
                          ["Type", spotType],
                          ["Name", title],
                          ["Price", price ? `₹${price}/hr (you keep 100%)` : "Free"],
                          ["Hours", `${fromTime} – ${toTime}`],
                          ["Amenities", amenities.length > 0 ? `${amenities.length} selected` : "None"],
                        ].map(([k, v]) => (
                          <div key={k} className="flex justify-between items-center">
                            <span className="text-slate-400">{k}</span>
                            <span className="font-medium text-slate-700 capitalize text-right max-w-[55%] truncate">{v}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button onClick={() => setStep(2)} className="flex items-center justify-center gap-1.5 flex-1 rounded-2xl border border-slate-200 bg-white py-3.5 text-[13px] font-semibold text-slate-600 active:scale-[0.98] transition-all">
                        <ChevronLeft size={14} /> Back
                      </button>
                      <button onClick={handleSubmit}
                        className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 py-3.5 text-[14px] font-bold text-white shadow-lg shadow-emerald-500/20 active:scale-[0.97] transition-all">
                        <Check size={15} /> List & Earn 50 Coins
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <BottomNav />
    </div>
  );
}

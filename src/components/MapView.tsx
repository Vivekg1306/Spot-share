"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { ParkingSpot } from "@/types";
import { useStore } from "@/store/useStore";

function createIcon(status: ParkingSpot["status"]) {
  const cls =
    status === "available"
      ? "spot-marker-available"
      : status === "leaving_soon"
      ? "spot-marker-leaving"
      : "spot-marker-occupied";

  const size: [number, number] =
    status === "leaving_soon" ? [24, 24] : status === "available" ? [22, 22] : [10, 10];

  return L.divIcon({
    className: cls,
    iconSize: size,
    iconAnchor: [size[0] / 2, size[1] / 2],
  });
}

function RecenterMap({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], 15, { animate: true });
  }, [lat, lng, map]);
  return null;
}

interface MapViewProps {
  center: { lat: number; lng: number };
  onSpotSelect: (spot: ParkingSpot) => void;
}

export default function MapView({ center, onSpotSelect }: MapViewProps) {
  const { spots, filterType } = useStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 rounded-full border-[3px] border-emerald-500 border-t-transparent animate-spin" />
          <p className="text-[13px] text-slate-400 font-medium">Loading map...</p>
        </div>
      </div>
    );
  }

  const filtered = spots.filter((s) => {
    if (filterType === "all") return true;
    if (filterType === "available") return s.status === "available";
    if (filterType === "leaving_soon") return s.status === "leaving_soon";
    if (filterType === "private") return s.type === "private";
    return true;
  });

  return (
    <MapContainer
      center={[center.lat, center.lng]}
      zoom={15}
      scrollWheelZoom={true}
      zoomControl={false}
      attributionControl={false}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" />
      <RecenterMap lat={center.lat} lng={center.lng} />

      {filtered.map((spot) => (
        <Marker
          key={spot.id}
          position={[spot.lat, spot.lng]}
          icon={createIcon(spot.status)}
          eventHandlers={{ click: () => onSpotSelect(spot) }}
        >
          <Popup closeButton={false} autoPan={false} maxWidth={280} minWidth={240}>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-bold text-slate-900 text-[14px] leading-snug">{spot.label}</h3>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-[3px] text-[10px] font-bold ${
                    spot.status === "available"
                      ? "bg-emerald-100 text-emerald-700"
                      : spot.status === "leaving_soon"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {spot.status === "leaving_soon"
                    ? `${spot.leavingIn}m`
                    : spot.status === "available"
                    ? "Open"
                    : "Full"}
                </span>
              </div>
              <p className="text-[12px] text-slate-400 mb-3">{spot.address}</p>
              <div className="flex items-center gap-3 text-[12px] text-slate-500 mb-3.5">
                <span className="flex items-center gap-1">⭐ {spot.rating}</span>
                <span>📍 {spot.distance}km</span>
                <span className="font-bold text-slate-700">
                  {spot.price > 0 ? `₹${spot.price}/hr` : "Free"}
                </span>
              </div>
              {spot.status !== "occupied" && (
                <button
                  onClick={() => onSpotSelect(spot)}
                  className="w-full rounded-xl bg-emerald-500 py-2.5 text-[12px] font-bold text-white hover:bg-emerald-600 active:scale-[0.98] transition-all"
                >
                  {spot.status === "leaving_soon" ? "Claim Spot" : "Navigate"}
                </button>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

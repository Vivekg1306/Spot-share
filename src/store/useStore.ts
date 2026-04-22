import { create } from "zustand";
import { ParkingSpot, User, Transaction, Notification } from "@/types";
import { mockSpots, mockUser, mockTransactions } from "@/data/mockData";

interface AppState {
  user: User;
  spots: ParkingSpot[];
  transactions: Transaction[];
  notifications: Notification[];
  selectedSpot: ParkingSpot | null;
  isLeavingMode: boolean;
  leavingCountdown: number | null;
  searchQuery: string;
  filterType: "all" | "available" | "leaving_soon" | "private";

  setSelectedSpot: (spot: ParkingSpot | null) => void;
  startLeaving: (minutes: number) => void;
  stopLeaving: () => void;
  claimSpot: (spotId: string) => void;
  addCoins: (amount: number, description: string) => void;
  spendCoins: (amount: number, description: string) => void;
  setSearchQuery: (query: string) => void;
  setFilterType: (type: AppState["filterType"]) => void;
  markSpotAvailable: (spotId: string) => void;
  addNotification: (notification: Omit<Notification, "id" | "timestamp" | "read">) => void;
}

export const useStore = create<AppState>((set) => ({
  user: mockUser,
  spots: mockSpots,
  transactions: mockTransactions,
  notifications: [],
  selectedSpot: null,
  isLeavingMode: false,
  leavingCountdown: null,
  searchQuery: "",
  filterType: "all",

  setSelectedSpot: (spot) => set({ selectedSpot: spot }),

  startLeaving: (minutes) =>
    set((state) => ({
      isLeavingMode: true,
      leavingCountdown: minutes,
      user: { ...state.user, coins: state.user.coins + 10, spotsShared: state.user.spotsShared + 1 },
      transactions: [
        {
          id: `t-${Date.now()}`,
          type: "earned",
          amount: 10,
          description: "Shared your parking spot!",
          timestamp: "Just now",
          icon: "🅿️",
        },
        ...state.transactions,
      ],
    })),

  stopLeaving: () => set({ isLeavingMode: false, leavingCountdown: null }),

  claimSpot: (spotId) =>
    set((state) => ({
      spots: state.spots.map((s) => (s.id === spotId ? { ...s, status: "occupied" as const } : s)),
      user: { ...state.user, spotsFound: state.user.spotsFound + 1 },
      selectedSpot: null,
    })),

  addCoins: (amount, description) =>
    set((state) => ({
      user: { ...state.user, coins: state.user.coins + amount },
      transactions: [
        {
          id: `t-${Date.now()}`,
          type: "earned",
          amount,
          description,
          timestamp: "Just now",
          icon: "✨",
        },
        ...state.transactions,
      ],
    })),

  spendCoins: (amount, description) =>
    set((state) => ({
      user: { ...state.user, coins: state.user.coins - amount },
      transactions: [
        {
          id: `t-${Date.now()}`,
          type: "spent",
          amount: -amount,
          description,
          timestamp: "Just now",
          icon: "🚗",
        },
        ...state.transactions,
      ],
    })),

  setSearchQuery: (query) => set({ searchQuery: query }),
  setFilterType: (type) => set({ filterType: type }),

  markSpotAvailable: (spotId) =>
    set((state) => ({
      spots: state.spots.map((s) => (s.id === spotId ? { ...s, status: "available" as const } : s)),
    })),

  addNotification: (notification) =>
    set((state) => ({
      notifications: [
        {
          ...notification,
          id: `n-${Date.now()}`,
          timestamp: new Date().toISOString(),
          read: false,
        },
        ...state.notifications,
      ],
    })),
}));

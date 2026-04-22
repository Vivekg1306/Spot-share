export interface ParkingSpot {
  id: string;
  lat: number;
  lng: number;
  type: "street" | "private" | "commercial";
  status: "available" | "occupied" | "leaving_soon";
  label: string;
  address: string;
  price: number; // per hour in INR, 0 = free
  leavingIn?: number; // minutes
  owner?: string;
  rating: number;
  totalRatings: number;
  distance?: number; // km from user
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  coins: number;
  spotsShared: number;
  spotsFound: number;
  rank: number;
  streak: number;
  joinedDate: string;
  badges: Badge[];
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  earned: boolean;
}

export interface Transaction {
  id: string;
  type: "earned" | "spent" | "bonus";
  amount: number;
  description: string;
  timestamp: string;
  icon: string;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  coins: number;
  spotsShared: number;
  isCurrentUser?: boolean;
}

export interface Notification {
  id: string;
  type: "spot_available" | "spot_claimed" | "coins_earned" | "badge_earned";
  message: string;
  timestamp: string;
  read: boolean;
}

export interface ListedSpot {
  id: string;
  title: string;
  address: string;
  type: "driveway" | "garage" | "society" | "commercial";
  pricePerHour: number;
  availableFrom: string;
  availableTo: string;
  photos: string[];
  amenities: string[];
  lat: number;
  lng: number;
}

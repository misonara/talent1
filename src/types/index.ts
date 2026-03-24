import { ReactNode } from 'react';
import { User } from 'firebase/auth';

export type FirebaseUser = User;

export interface Talent {
  id: string;
  authorUid: string;
  name: string;
  category: string;
  title: string;
  description: string;
  pricePerMinute: number;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  isVerified: boolean;
  onlineStatus: 'online' | 'offline' | 'busy';
  createdAt?: any;
}

export interface Category {
  id: string;
  name: string;
  icon: ReactNode;
  color: string;
  description: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  role: 'client' | 'expert' | 'admin';
  bio?: string;
  expertise?: string[];
  createdAt?: any;
  updatedAt?: any;
}

export interface Booking {
  id: string;
  talentId: string;
  userId: string;
  expertUid: string;
  duration: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: any;
  talentTitle?: string;
  expertName?: string;
  clientName?: string;
}

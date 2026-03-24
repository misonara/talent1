import { 
  collection, 
  query, 
  onSnapshot, 
  setDoc, 
  doc, 
  getDoc,
  serverTimestamp,
  updateDoc,
  addDoc,
  where,
  db
} from '../firebase';
import { Talent, UserProfile, Booking } from '../types';

export const firebaseService = {
  // User Profile
  async getProfile(uid: string): Promise<UserProfile | null> {
    const docRef = doc(db, 'users', uid);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? (docSnap.data() as UserProfile) : null;
  },

  async createProfile(profile: UserProfile): Promise<void> {
    await setDoc(doc(db, 'users', profile.uid), {
      ...profile,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  },

  async updateProfile(uid: string, data: Partial<UserProfile>): Promise<void> {
    await updateDoc(doc(db, 'users', uid), {
      ...data,
      updatedAt: serverTimestamp()
    });
  },

  // Talents
  subscribeToTalents(callback: (talents: Talent[]) => void) {
    const q = query(collection(db, 'talents'));
    return onSnapshot(q, (snapshot) => {
      const talents = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })) as Talent[];
      callback(talents);
    });
  },

  async createTalent(talent: Omit<Talent, 'id'>): Promise<void> {
    await addDoc(collection(db, 'talents'), {
      ...talent,
      createdAt: serverTimestamp()
    });
  },

  // Bookings
  subscribeToUserBookings(uid: string, callback: (bookings: Booking[]) => void) {
    const q = query(collection(db, 'bookings'), where('userId', '==', uid));
    return onSnapshot(q, (snapshot) => {
      const bookings = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })) as Booking[];
      callback(bookings);
    });
  },

  subscribeToExpertBookings(uid: string, callback: (bookings: Booking[]) => void) {
    const q = query(collection(db, 'bookings'), where('expertUid', '==', uid));
    return onSnapshot(q, (snapshot) => {
      const bookings = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })) as Booking[];
      callback(bookings);
    });
  },

  async createBooking(booking: Omit<Booking, 'id'>): Promise<string> {
    const bookingId = crypto.randomUUID();
    await setDoc(doc(db, 'bookings', bookingId), {
      ...booking,
      id: bookingId,
      createdAt: serverTimestamp()
    });
    return bookingId;
  }
};

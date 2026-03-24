import { useState, useEffect } from 'react';
import { onAuthStateChanged, auth, googleProvider, signInWithPopup, signOut } from '../firebase';
import { FirebaseUser, UserProfile } from '../types';
import { firebaseService } from '../services/firebaseService';

export const useAuth = () => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        try {
          let userProfile = await firebaseService.getProfile(firebaseUser.uid);
          if (!userProfile) {
            userProfile = {
              uid: firebaseUser.uid,
              email: firebaseUser.email || '',
              displayName: firebaseUser.displayName || '사용자',
              photoURL: firebaseUser.photoURL || '',
              role: 'client'
            };
            await firebaseService.createProfile(userProfile);
          }
          setProfile(userProfile);
        } catch (error) {
          console.error("Error syncing profile:", error);
        }
      } else {
        setProfile(null);
      }
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const login = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login Error:", error);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  return { user, profile, isLoading, login, logout, setProfile };
};

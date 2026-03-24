import { useState, useEffect } from 'react';
import { Talent } from '../types';
import { firebaseService } from '../services/firebaseService';
import { INITIAL_TALENTS } from '../constants';

export const useTalents = (user: any) => {
  const [talents, setTalents] = useState<Talent[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = firebaseService.subscribeToTalents(async (fetchedTalents) => {
      if (fetchedTalents.length === 0 && user) {
        // Seed initial talents if empty
        for (const talent of INITIAL_TALENTS) {
          await firebaseService.createTalent(talent);
        }
      } else {
        setTalents(fetchedTalents);
      }
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, [user]);

  return { talents, isLoading };
};

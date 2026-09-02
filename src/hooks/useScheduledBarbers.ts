import { useEffect, useState } from 'react';
import type { Barber } from '../types/barber';
import { getScheduledBarbersForDate } from '../services/scheduleService';

interface UseScheduledBarbersResult {
  barbers: Barber[];
  isLoading: boolean;
  error: string | null;
}

export function useScheduledBarbers(date: string): UseScheduledBarbersResult {
  const [barbers, setBarbers] = useState<Barber[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    setIsLoading(true);
    setError(null);

    getScheduledBarbersForDate(date)
      .then((result) => {
        if (!isCancelled) {
          setBarbers(result);
        }
      })
      .catch(() => {
        if (!isCancelled) {
          setError('Unable to load scheduled barbers for the selected date.');
        }
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [date]);

  return { barbers, isLoading, error };
}

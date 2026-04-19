import { useState, useEffect } from 'react';
import { fetchRooms } from '../utils/roomApi';
import type { Room } from '../types/room';

export interface UseRoomListResult {
  rooms: Room[];
  loading: boolean;
  error: string | null;
}

export function useRoomList(): UseRoomListResult {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchRooms()
      .then((data) => {
        if (!cancelled) setRooms(data);
      })
      .catch(() => {
        if (!cancelled) setError('Failed to load rooms');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { rooms, loading, error };
}

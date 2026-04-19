import { useState, useEffect, useCallback } from 'react';
import { fetchRoom } from '../utils/roomApi';
import type { Room } from '../types/room';

export interface UseRoomDetailResult {
  room: Room | null;
  loading: boolean;
  error: string | null;
  retry: () => void;
}

export function useRoomDetail(id: string): UseRoomDetailResult {
  const [room, setRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchRoom(id);
      setRoom(data);
    } catch {
      setError('Failed to load room information');
      setRoom(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void load();
  }, [load]);

  return { room, loading, error, retry: load };
}

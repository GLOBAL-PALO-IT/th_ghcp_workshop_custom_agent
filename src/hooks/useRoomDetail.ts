import { useState, useEffect, useCallback } from 'react';
import type { Room } from '../types/room';
import { fetchRoomById } from '../services/roomService';

interface UseRoomDetailResult {
  room: Room | null;
  loading: boolean;
  error: string | null;
  retry: () => void;
}

export function useRoomDetail(roomId: string): UseRoomDetailResult {
  const [room, setRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadRoom = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchRoomById(roomId);
      setRoom(data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to load room details';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [roomId]);

  useEffect(() => {
    void loadRoom();
  }, [loadRoom]);

  return { room, loading, error, retry: loadRoom };
}

import type { Room } from '../types/room';

export async function fetchRoomById(id: string): Promise<Room> {
  const response = await fetch(`/api/rooms/${encodeURIComponent(id)}`);
  if (!response.ok) {
    throw new Error('Failed to load room information');
  }
  return response.json() as Promise<Room>;
}

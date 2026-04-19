import type { Room } from '../types/room';

const API_DELAY_MS = 500;

const MOCK_ROOMS: Room[] = [
  {
    id: '1',
    name: 'Innovation Hub',
    status: 'Available',
    capacity: 8,
    building: 'Tower A',
    floor: '3rd',
    location: 'Zone B - East Wing',
    description: 'Cozy space for small team brainstorming sessions.',
    amenities: ['WiFi', 'Whiteboard', 'Projector', 'Natural Light'],
    operatingHours: [
      { day: 'Monday', open: '09:00', close: '17:00' },
      { day: 'Tuesday', open: '09:00', close: '17:00' },
      { day: 'Wednesday', open: '09:00', close: '17:00' },
      { day: 'Thursday', open: '09:00', close: '17:00' },
      { day: 'Friday', open: '09:00', close: '17:00' },
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop',
  },
  {
    id: '2',
    name: 'Executive Suite',
    status: 'Reserved',
    capacity: 20,
    building: 'Tower B',
    floor: '10th',
    location: 'Zone A - North Wing',
    description:
      'Premium boardroom with panoramic city views, ideal for client presentations.',
    amenities: ['WiFi', 'Projector', 'TV', 'Air Conditioning', 'Coffee', 'Phone'],
    operatingHours: [
      { day: 'Monday', open: '08:00', close: '18:00' },
      { day: 'Tuesday', open: '08:00', close: '18:00' },
      { day: 'Wednesday', open: '08:00', close: '18:00' },
      { day: 'Thursday', open: '08:00', close: '18:00' },
      { day: 'Friday', open: '08:00', close: '18:00' },
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1505409859467-3a796fd5798e?w=800&auto=format&fit=crop',
  },
  {
    id: '3',
    name: 'Creative Lab',
    status: 'Available',
    capacity: null,
    building: null,
    floor: null,
    location: null,
    description: null,
    amenities: [],
    operatingHours: [],
    imageUrl: undefined,
  },
];

export async function fetchRoom(id: string): Promise<Room> {
  await new Promise<void>((resolve) => setTimeout(resolve, API_DELAY_MS));
  const room = MOCK_ROOMS.find((r) => r.id === id);
  if (!room) {
    throw new Error(`Room with id "${id}" not found`);
  }
  return {
    ...room,
    amenities: [...room.amenities],
    operatingHours: room.operatingHours.map((h) => ({ ...h })),
  };
}

export async function fetchRooms(): Promise<Room[]> {
  await new Promise<void>((resolve) => setTimeout(resolve, 400));
  return MOCK_ROOMS.map((r) => ({
    ...r,
    amenities: [...r.amenities],
    operatingHours: r.operatingHours.map((h) => ({ ...h })),
  }));
}

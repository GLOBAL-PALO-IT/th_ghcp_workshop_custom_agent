export interface OperatingHour {
  day: string;
  open: string;
  close: string;
}

export type RoomStatus = 'Available' | 'Reserved';

export interface Room {
  id: string;
  name: string;
  status: RoomStatus;
  capacity: number | null;
  building: string | null;
  floor: string | null;
  location: string | null;
  description: string | null;
  amenities: string[];
  operatingHours: OperatingHour[];
  imageUrl?: string;
}

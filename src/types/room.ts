export interface OperatingHours {
  day: string;
  openTime: string;
  closeTime: string;
}

export type RoomStatus = 'Available' | 'Reserved';

export interface Room {
  id: string;
  name: string;
  status: RoomStatus;
  capacity: number;
  building: string;
  floor: string;
  location: string;
  description?: string;
  amenities?: string[];
  operatingHours?: OperatingHours[];
  imageUrl?: string;
}

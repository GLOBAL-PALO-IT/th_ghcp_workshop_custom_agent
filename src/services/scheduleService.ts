import type { Barber } from '../types/barber';

// Mock data source standing in for KAN-2 (Schedule Daily Working Barbers) persistence.
const BARBERS: Barber[] = [
  { id: 'barber-1', name: 'Alex Rivera' },
  { id: 'barber-2', name: 'Jamie Chen' },
  { id: 'barber-3', name: 'Morgan Lee' },
];

const SCHEDULE_BY_DATE: Record<string, string[]> = {
  '2026-09-03': ['barber-1', 'barber-2', 'barber-3'],
  '2026-09-04': [],
};

export async function getScheduledBarbersForDate(date: string): Promise<Barber[]> {
  const scheduledBarberIds = SCHEDULE_BY_DATE[date] ?? [];
  return BARBERS.filter((barber) => scheduledBarberIds.includes(barber.id));
}

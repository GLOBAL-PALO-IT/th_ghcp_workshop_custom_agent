import type { Barber } from '../types/barber';

interface ScheduledBarbersListProps {
  barbers: Barber[];
  isLoading: boolean;
  error: string | null;
}

export function ScheduledBarbersList({ barbers, isLoading, error }: ScheduledBarbersListProps) {
  if (isLoading) {
    return <p data-testid="scheduled-barbers-loading">Loading scheduled barbers…</p>;
  }

  if (error) {
    return (
      <p role="alert" data-testid="scheduled-barbers-error">
        {error}
      </p>
    );
  }

  if (barbers.length === 0) {
    return (
      <p data-testid="scheduled-barbers-empty" className="scheduled-barbers-empty">
        No eligible barbers are available for this date.
      </p>
    );
  }

  return (
    <ul data-testid="scheduled-barbers-list" className="scheduled-barbers-list">
      {barbers.map((barber) => (
        <li key={barber.id} data-testid="scheduled-barber-item" className="scheduled-barber-item">
          {barber.name}
        </li>
      ))}
    </ul>
  );
}

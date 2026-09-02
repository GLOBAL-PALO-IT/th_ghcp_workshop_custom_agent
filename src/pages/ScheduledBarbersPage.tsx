import { useState } from 'react';
import { useScheduledBarbers } from '../hooks/useScheduledBarbers';
import { ScheduledBarbersList } from '../components/ScheduledBarbersList';

const DEFAULT_SCHEDULED_DATE = '2026-09-03';

export function ScheduledBarbersPage() {
  const [selectedDate, setSelectedDate] = useState(DEFAULT_SCHEDULED_DATE);
  const { barbers, isLoading, error } = useScheduledBarbers(selectedDate);

  return (
    <main className="scheduled-barbers-page">
      <h1>Scheduled Working Barbers</h1>
      <label htmlFor="schedule-date">Appointment date</label>
      <input
        id="schedule-date"
        type="date"
        value={selectedDate}
        onChange={(event) => setSelectedDate(event.target.value)}
      />
      <ScheduledBarbersList barbers={barbers} isLoading={isLoading} error={error} />
    </main>
  );
}

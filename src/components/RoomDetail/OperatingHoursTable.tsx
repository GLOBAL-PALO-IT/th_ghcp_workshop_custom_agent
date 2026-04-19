import type { OperatingHours } from '../../types/room';

const UNAVAILABLE_MESSAGE = 'Operating hours unavailable';

interface OperatingHoursTableProps {
  operatingHours?: OperatingHours[];
}

export function OperatingHoursTable({ operatingHours }: OperatingHoursTableProps) {
  const hasHours = operatingHours && operatingHours.length > 0;

  return (
    <section aria-labelledby="hours-heading" className="room-section">
      <h2 id="hours-heading" className="room-section__title">
        Operating Hours
      </h2>
      {hasHours ? (
        <table className="operating-hours-table" aria-label="Operating hours by day">
          <thead>
            <tr>
              <th scope="col">Day</th>
              <th scope="col">Hours</th>
            </tr>
          </thead>
          <tbody>
            {operatingHours.map(({ day, openTime, closeTime }) => (
              <tr key={day}>
                <td>{day}</td>
                <td>{`${openTime} - ${closeTime}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="room-section__empty">{UNAVAILABLE_MESSAGE}</p>
      )}
    </section>
  );
}

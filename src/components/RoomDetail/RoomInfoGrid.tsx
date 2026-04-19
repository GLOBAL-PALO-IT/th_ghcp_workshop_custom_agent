const NOT_SPECIFIED = 'Not specified';

interface RoomInfoGridProps {
  capacity: number;
  building: string;
  floor: string;
  location: string;
}

export function RoomInfoGrid({ capacity, building, floor, location }: RoomInfoGridProps) {
  const fields: Array<{ label: string; value: string | number | undefined }> = [
    { label: 'Capacity', value: capacity },
    { label: 'Building', value: building },
    { label: 'Floor', value: floor },
    { label: 'Location', value: location },
  ];

  return (
    <div className="room-info-grid" aria-label="Room details">
      {fields.map(({ label, value }) => (
        <div key={label} className="room-info-grid__item">
          <span className="room-info-grid__label">{label}</span>
          <span className="room-info-grid__value">
            {value !== undefined && value !== '' && value !== null
              ? String(value)
              : NOT_SPECIFIED}
          </span>
        </div>
      ))}
    </div>
  );
}

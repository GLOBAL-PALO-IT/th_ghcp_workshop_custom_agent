const AMENITY_ICONS: Record<string, string> = {
  WiFi: '📶',
  Whiteboard: '🖊️',
  'Natural Light': '☀️',
  Projector: '📽️',
  'Video Conferencing': '📹',
  'Air Conditioning': '❄️',
  TV: '📺',
  Phone: '📞',
  Printer: '🖨️',
  Coffee: '☕',
};

const DEFAULT_ICON = '✓';
const NO_AMENITIES_MESSAGE = 'No amenities listed';

interface AmenitiesListProps {
  amenities?: string[];
}

export function AmenitiesList({ amenities }: AmenitiesListProps) {
  const hasAmenities = amenities && amenities.length > 0;

  return (
    <section aria-labelledby="amenities-heading" className="room-section">
      <h2 id="amenities-heading" className="room-section__title">
        Amenities
      </h2>
      {hasAmenities ? (
        <ul className="amenities-list" aria-label="Amenities">
          {amenities.map((amenity) => (
            <li key={amenity} className="amenities-list__item">
              <span className="amenities-list__icon" aria-hidden="true">
                {AMENITY_ICONS[amenity] ?? DEFAULT_ICON}
              </span>
              <span>{amenity}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="room-section__empty">{NO_AMENITIES_MESSAGE}</p>
      )}
    </section>
  );
}

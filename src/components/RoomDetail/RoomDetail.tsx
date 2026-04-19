import type { Room } from '../../types/room';
import './RoomDetail.css';

const PLACEHOLDER_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%23e5e7eb'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='24' fill='%236b7280'%3ERoom Image%3C/text%3E%3C/svg%3E";

const AMENITY_ICONS: Record<string, string> = {
  WiFi: '📶',
  Whiteboard: '📝',
  Projector: '📽',
  'Natural Light': '🌤',
  Coffee: '☕',
  TV: '📺',
  'Air Conditioning': '❄',
  Phone: '📞',
};

interface RoomDetailProps {
  room: Room;
}

export function RoomDetail({ room }: RoomDetailProps) {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = PLACEHOLDER_IMAGE;
  };

  return (
    <article className="room-detail">
      {/* AC6: Room image */}
      <div className="room-detail__image-wrapper">
        <img
          data-testid="room-image"
          src={room.imageUrl ?? PLACEHOLDER_IMAGE}
          alt={`${room.name} room`}
          className="room-detail__image"
          onError={handleImageError}
        />
      </div>

      {/* AC1: Room name + status */}
      <header className="room-detail__header">
        <h1 className="room-detail__name" data-testid="room-name" tabIndex={0}>
          {room.name}
        </h1>
        <span
          className={`room-detail__status room-detail__status--${room.status.toLowerCase()}`}
          data-testid="room-status"
          tabIndex={0}
        >
          {room.status}
        </span>
      </header>

      {/* AC2: Basic info */}
      <section className="room-detail__section" aria-label="Room information">
        <h2 className="room-detail__section-title">Room Information</h2>
        <dl className="room-detail__info-grid">
          <div className="room-detail__info-item" tabIndex={0}>
            <dt className="room-detail__info-label">Capacity</dt>
            <dd className="room-detail__info-value" data-testid="room-capacity">
              {room.capacity !== null ? room.capacity : 'N/A'}
            </dd>
          </div>
          <div className="room-detail__info-item" tabIndex={0}>
            <dt className="room-detail__info-label">Building</dt>
            <dd className="room-detail__info-value" data-testid="room-building">
              {room.building ?? 'Not specified'}
            </dd>
          </div>
          <div className="room-detail__info-item" tabIndex={0}>
            <dt className="room-detail__info-label">Floor</dt>
            <dd className="room-detail__info-value" data-testid="room-floor">
              {room.floor ?? 'Not specified'}
            </dd>
          </div>
          <div className="room-detail__info-item" tabIndex={0}>
            <dt className="room-detail__info-label">Location</dt>
            <dd className="room-detail__info-value" data-testid="room-location">
              {room.location ?? 'Not specified'}
            </dd>
          </div>
        </dl>
      </section>

      {/* AC3: About This Room */}
      <section
        className="room-detail__section"
        aria-label="About this room"
        data-testid="about-section"
      >
        <h2 className="room-detail__section-title">About This Room</h2>
        <p
          className="room-detail__description"
          data-testid="room-description"
          tabIndex={0}
        >
          {room.description ?? 'Not specified'}
        </p>
      </section>

      {/* AC4: Amenities */}
      <section
        className="room-detail__section"
        aria-label="Amenities"
        data-testid="amenities-section"
      >
        <h2 className="room-detail__section-title">Amenities</h2>
        {room.amenities.length === 0 ? (
          <p
            className="room-detail__empty"
            data-testid="no-amenities"
            tabIndex={0}
          >
            No amenities listed
          </p>
        ) : (
          <ul className="room-detail__amenities" data-testid="amenities-list">
            {room.amenities.map((amenity) => (
              <li
                key={amenity}
                className="room-detail__amenity"
                data-testid="amenity-item"
                tabIndex={0}
              >
                <span
                  className="room-detail__amenity-icon"
                  aria-hidden="true"
                >
                  {AMENITY_ICONS[amenity] ?? '•'}
                </span>
                <span>{amenity}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* AC5: Operating Hours */}
      <section
        className="room-detail__section"
        aria-label="Operating hours"
        data-testid="operating-hours-section"
      >
        <h2 className="room-detail__section-title">Operating Hours</h2>
        {room.operatingHours.length === 0 ? (
          <p
            className="room-detail__empty"
            data-testid="hours-unavailable"
            tabIndex={0}
          >
            Operating hours unavailable
          </p>
        ) : (
          <table
            className="room-detail__hours-table"
            data-testid="hours-table"
            tabIndex={0}
          >
            <thead>
              <tr>
                <th scope="col">Day</th>
                <th scope="col">Hours</th>
              </tr>
            </thead>
            <tbody>
              {room.operatingHours.map((hour) => (
                <tr key={hour.day}>
                  <td>{hour.day}</td>
                  <td>{hour.open} - {hour.close}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </article>
  );
}

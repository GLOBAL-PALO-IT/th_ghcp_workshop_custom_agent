import { Link } from 'react-router-dom';
import { useRoomList } from '../../hooks/useRoomList';
import './RoomList.css';

export function RoomList() {
  const { rooms, loading, error } = useRoomList();

  if (loading) {
    return (
      <div className="room-list__loading" data-testid="room-list-loading">
        Loading rooms...
      </div>
    );
  }

  if (error) {
    return (
      <div className="room-list__error" data-testid="room-list-error">
        {error}
      </div>
    );
  }

  return (
    <section aria-label="Available rooms">
      <h1 className="room-list__heading">Meeting Rooms</h1>
      <ul className="room-list" data-testid="room-list">
        {rooms.map((room) => (
          <li key={room.id} className="room-list__item">
            <Link
              to={`/rooms/${room.id}`}
              className="room-card"
              data-testid="room-card"
              aria-label={`View details for ${room.name}`}
            >
              <div className="room-card__image-wrapper">
                <img
                  src={
                    room.imageUrl ??
                    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200'%3E%3Crect width='400' height='200' fill='%23e5e7eb'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='16' fill='%236b7280'%3ERoom%3C/text%3E%3C/svg%3E"
                  }
                  alt={room.name}
                  className="room-card__image"
                  onError={(e) => {
                    e.currentTarget.src =
                      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200'%3E%3Crect width='400' height='200' fill='%23e5e7eb'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='16' fill='%236b7280'%3ERoom%3C/text%3E%3C/svg%3E";
                  }}
                />
              </div>
              <div className="room-card__body">
                <div className="room-card__header">
                  <h2 className="room-card__name">{room.name}</h2>
                  <span
                    className={`room-card__status room-card__status--${room.status.toLowerCase()}`}
                  >
                    {room.status}
                  </span>
                </div>
                {room.capacity !== null && (
                  <p className="room-card__capacity">
                    Capacity: {room.capacity}
                  </p>
                )}
                {room.building && (
                  <p className="room-card__building">{room.building}</p>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

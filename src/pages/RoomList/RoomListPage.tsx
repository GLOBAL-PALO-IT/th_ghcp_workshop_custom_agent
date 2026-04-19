import { useNavigate } from 'react-router-dom';
import { MOCK_ROOMS } from '../../utils/mockRooms';
import './RoomListPage.css';

export function RoomListPage() {
  const navigate = useNavigate();

  return (
    <main className="room-list-page">
      <h1 className="room-list-page__title">Available Meeting Rooms</h1>
      <ul className="room-list" aria-label="Meeting rooms">
        {MOCK_ROOMS.map((room) => (
          <li key={room.id} className="room-list__item">
            <button
              type="button"
              className="room-card"
              onClick={() => navigate(`/room/${room.id}`)}
              aria-label={`View details for ${room.name}`}
            >
              <span className="room-card__name">{room.name}</span>
              <span
                className={`room-card__status room-card__status--${room.status.toLowerCase()}`}
              >
                {room.status}
              </span>
              <span className="room-card__capacity">
                Capacity: {room.capacity}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}

import { useParams, useNavigate } from 'react-router-dom';
import { useRoomDetail } from '../../hooks/useRoomDetail';
import { RoomStatusBadge } from '../../components/RoomDetail/RoomStatusBadge';
import { RoomInfoGrid } from '../../components/RoomDetail/RoomInfoGrid';
import { AmenitiesList } from '../../components/RoomDetail/AmenitiesList';
import { OperatingHoursTable } from '../../components/RoomDetail/OperatingHoursTable';
import { RoomImage } from '../../components/RoomDetail/RoomImage';
import { RoomDetailSkeleton } from '../../components/RoomDetail/RoomDetailSkeleton';
import './RoomDetailPage.css';

const DESCRIPTION_FALLBACK = 'N/A';

export function RoomDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { room, loading, error, retry } = useRoomDetail(id ?? '');

  if (loading) {
    return (
      <main className="room-detail-page">
        <RoomDetailSkeleton />
      </main>
    );
  }

  if (error) {
    return (
      <main className="room-detail-page">
        <div className="room-detail-error" role="alert">
          <p className="room-detail-error__message">
            Unable to load room details. {error}
          </p>
          <button
            type="button"
            className="btn btn--primary"
            onClick={retry}
          >
            Retry
          </button>
        </div>
      </main>
    );
  }

  if (!room) {
    return null;
  }

  return (
    <main className="room-detail-page">
      <nav aria-label="Breadcrumb" className="room-detail-nav">
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() => navigate('/')}
        >
          ← Back to Room List
        </button>
      </nav>

      <RoomImage imageUrl={room.imageUrl} roomName={room.name} />

      <div className="room-detail-content">
        <header className="room-detail-header">
          <h1 className="room-detail-header__name">{room.name}</h1>
          <RoomStatusBadge status={room.status} />
        </header>

        <RoomInfoGrid
          capacity={room.capacity}
          building={room.building}
          floor={room.floor}
          location={room.location}
        />

        <section aria-labelledby="description-heading" className="room-section">
          <h2 id="description-heading" className="room-section__title">
            About This Room
          </h2>
          <p className="room-section__text">
            {room.description || DESCRIPTION_FALLBACK}
          </p>
        </section>

        <AmenitiesList amenities={room.amenities} />

        <OperatingHoursTable operatingHours={room.operatingHours} />
      </div>
    </main>
  );
}

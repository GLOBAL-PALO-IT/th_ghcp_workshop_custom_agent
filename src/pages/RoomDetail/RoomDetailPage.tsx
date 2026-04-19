import { useParams, Link, useNavigate } from 'react-router-dom';
import { useRoomDetail } from '../../hooks/useRoomDetail';
import { RoomDetail } from '../../components/RoomDetail/RoomDetail';
import './RoomDetailPage.css';

export function RoomDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { room, loading, error, retry } = useRoomDetail(id ?? '');

  if (loading) {
    return (
      <div className="room-detail-page">
        <div className="room-detail-page__loading" data-testid="loading-state">
          <div className="room-detail-page__spinner" aria-label="Loading" />
          <p>Loading room details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="room-detail-page">
        <div className="room-detail-page__error" data-testid="error-message">
          <p className="room-detail-page__error-text">{error}</p>
          <button
            className="room-detail-page__retry-btn"
            data-testid="retry-button"
            onClick={() => void retry()}
          >
            Retry
          </button>
          <button
            className="room-detail-page__back-btn"
            data-testid="back-button"
            onClick={() => navigate('/rooms')}
          >
            ← Back to Rooms
          </button>
        </div>
      </div>
    );
  }

  if (!room) {
    return null;
  }

  return (
    <div className="room-detail-page">
      <nav className="room-detail-page__nav" aria-label="Breadcrumb">
        <Link
          to="/rooms"
          className="room-detail-page__back-link"
          data-testid="back-button"
        >
          ← Back to Rooms
        </Link>
      </nav>
      <RoomDetail room={room} />
    </div>
  );
}

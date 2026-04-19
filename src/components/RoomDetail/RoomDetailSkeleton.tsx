export function RoomDetailSkeleton() {
  return (
    <div className="room-detail-skeleton" aria-busy="true" aria-label="Loading room details">
      <div className="skeleton skeleton--image" />
      <div className="room-detail-skeleton__content">
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--badge" />
        <div className="room-info-grid">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="room-info-grid__item">
              <div className="skeleton skeleton--label" />
              <div className="skeleton skeleton--value" />
            </div>
          ))}
        </div>
        <div className="skeleton skeleton--text" />
        <div className="skeleton skeleton--text" />
        <div className="skeleton skeleton--text" />
      </div>
    </div>
  );
}

import type { RoomStatus } from '../../types/room';

interface RoomStatusBadgeProps {
  status: RoomStatus;
}

export function RoomStatusBadge({ status }: RoomStatusBadgeProps) {
  const isAvailable = status === 'Available';

  return (
    <span
      className={`room-status-badge room-status-badge--${isAvailable ? 'available' : 'reserved'}`}
      aria-label={`Room status: ${status}`}
    >
      {status}
    </span>
  );
}

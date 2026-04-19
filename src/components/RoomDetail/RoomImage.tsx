import { useState } from 'react';

const PLACEHOLDER_IMAGE_URL =
  'https://placehold.co/800x400?text=Room+Image+Unavailable';

interface RoomImageProps {
  imageUrl?: string;
  roomName: string;
}

export function RoomImage({ imageUrl, roomName }: RoomImageProps) {
  const [imgSrc, setImgSrc] = useState(imageUrl ?? PLACEHOLDER_IMAGE_URL);

  const handleError = () => {
    setImgSrc(PLACEHOLDER_IMAGE_URL);
  };

  return (
    <div className="room-image-container">
      <img
        src={imgSrc}
        alt={`${roomName} room image`}
        className="room-image"
        onError={handleError}
      />
    </div>
  );
}

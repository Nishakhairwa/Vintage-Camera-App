
import React from 'react';

interface CameraFeedProps {
  videoRef: React.RefObject<HTMLVideoElement>;
  filterClass: string;
}

const CameraFeed: React.FC<CameraFeedProps> = ({ videoRef, filterClass }) => {
  return (
    <div className="relative w-full h-full bg-stone-900 rounded-lg overflow-hidden shadow-lg border-4 border-stone-800">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className={`w-full h-full object-cover transform -scale-x-100 transition-all duration-300 ${filterClass}`}
      />
    </div>
  );
};

export default CameraFeed;

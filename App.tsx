
import React, { useState, useRef, useEffect, useCallback } from 'react';
import type { Filter } from './types';
import { FILTERS } from './constants';
import CameraFeed from './components/CameraFeed';
import FilterSelector from './components/FilterSelector';
import ActionButton from './components/ActionButton';
import { CameraIcon, DownloadIcon, ResetIcon } from './components/Icons';

const App: React.FC = () => {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<Filter>(FILTERS[0]);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const setupCamera = useCallback(async () => {
    try {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      const newStream = await navigator.mediaDevices.getUserMedia({ 
        video: {
          width: { ideal: 1920 },
          height: { ideal: 1080 },
          facingMode: "user"
        } 
      });
      setStream(newStream);
      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
      }
      setError(null);
    } catch (err) {
      console.error("Error accessing camera:", err);
      setError("Could not access the camera. Please check permissions and try again.");
    }
  }, [stream]);

  useEffect(() => {
    setupCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCapture = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (video && canvas) {
      const context = canvas.getContext('2d');
      if (context) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        // Flip the canvas horizontally to un-mirror the selfie
        context.translate(canvas.width, 0);
        context.scale(-1, 1);
        
        context.filter = selectedFilter.canvasFilter;
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Reset transform to avoid affecting other canvas operations
        context.setTransform(1, 0, 0, 1, 0, 0);

        setCapturedImage(canvas.toDataURL('image/jpeg', 0.9));
      }
    }
  }, [selectedFilter]);

  const handleDownload = () => {
    if (capturedImage) {
      const link = document.createElement('a');
      link.href = capturedImage;
      const filterName = selectedFilter.name.toLowerCase().replace(' ', '-');
      link.download = `vintage-cam-${filterName}-${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleRetake = () => {
    setCapturedImage(null);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 text-stone-800">
      <main className="w-full max-w-2xl mx-auto flex flex-col items-center">
        <header className="text-center mb-6">
          <h1 className="text-4xl font-bold tracking-tight text-stone-900">Vintage Cam</h1>
          <p className="text-stone-600 mt-1">Capture moments with a classic touch.</p>
        </header>
        
        <div className="w-full aspect-[4/3] rounded-lg mb-4">
          {error ? (
            <div className="w-full h-full flex flex-col items-center justify-center bg-stone-200 rounded-lg p-4 text-center border-2 border-dashed border-stone-400">
                <p className="text-red-600 font-semibold">{error}</p>
                <button onClick={setupCamera} className="mt-4 px-4 py-2 bg-stone-700 text-amber-50 rounded-md">
                  Try Again
                </button>
            </div>
          ) : capturedImage ? (
            <div className="w-full h-full relative">
              <img src={capturedImage} alt="Captured with filter" className="w-full h-full object-contain rounded-lg shadow-lg border-4 border-stone-800" />
            </div>
          ) : (
            <CameraFeed videoRef={videoRef} filterClass={selectedFilter.class} />
          )}
        </div>

        <canvas ref={canvasRef} className="hidden" />

        { !error && (
            <div className="w-full flex flex-col items-center space-y-4">
              {capturedImage ? (
                <div className="flex space-x-4">
                  <ActionButton onClick={handleDownload} title="Download Photo">
                    <DownloadIcon />
                    <span>Download</span>
                  </ActionButton>
                  <ActionButton onClick={handleRetake} title="Take a new Photo" className="bg-stone-200 text-stone-800 hover:bg-stone-300">
                    <ResetIcon />
                    <span>Retake</span>
                  </ActionButton>
                </div>
              ) : (
                <>
                  <FilterSelector filters={FILTERS} selectedFilter={selectedFilter} onSelectFilter={setSelectedFilter} />
                  <ActionButton onClick={handleCapture} disabled={!stream} title="Capture Photo">
                    <CameraIcon />
                    <span>Capture</span>
                  </ActionButton>
                </>
              )}
            </div>
          )
        }
      </main>
    </div>
  );
};

export default App;

import { useEffect, useRef, useState } from "react";

interface VideoBackgroundProps {
  src: string;
  fallbackImage?: string;
  overlay?: boolean;
  overlayOpacity?: number;
  className?: string;
}

export function VideoBackground({ src, fallbackImage, overlay = true, overlayOpacity = 0.5, className = "" }: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {fallbackImage && (
        <img
          src={fallbackImage}
          alt=""
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${loaded ? "opacity-0" : "opacity-100"}`}
        />
      )}
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        onLoadedData={() => setLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
      {overlay && (
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, rgba(5,5,5,${overlayOpacity * 0.8}) 0%, rgba(5,5,5,${overlayOpacity * 0.3}) 40%, rgba(5,5,5,${overlayOpacity * 0.6}) 70%, rgba(5,5,5,${overlayOpacity}) 100%)`,
          }}
        />
      )}
    </div>
  );
}

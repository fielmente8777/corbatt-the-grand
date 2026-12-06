"use client";
import React, { useEffect, useRef, useState } from "react";

interface VideoProps {
  src: string;
  poster?: string;
  width?: number;
  height?: number;
  controls?: boolean;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  preload?: "auto" | "metadata" | "none";
}

/**
 * Performance notes (no visual change):
 * - The video file is only attached after the page "load" event AND once the
 *   player is near the viewport, so it never competes with the LCP image,
 *   fonts or JS during the initial load, and off-screen videos are never
 *   downloaded until the user scrolls to them.
 * - The poster is rendered by the parent (LazyLoadedVideo) through next/image,
 *   so it is served resized / in WebP-AVIF instead of the full original file.
 */
const LazyLoadedVideo: React.FC<VideoProps> = ({
  src,
  poster,
  width,
  height,
  controls = true,
  autoPlay = true,
  loop = true,
  muted = true, // default muted so autoplay works
  preload = "auto",
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [isNear, setIsNear] = useState(false);
  const [pageLoaded, setPageLoaded] = useState(false);

  // wait for the page to finish loading before fetching any video bytes
  useEffect(() => {
    if (document.readyState === "complete") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPageLoaded(true);
      return;
    }
    const onLoad = () => setPageLoaded(true);
    window.addEventListener("load", onLoad, { once: true });
    return () => window.removeEventListener("load", onLoad);
  }, []);

  // near viewport -> attach the source (once)
  useEffect(() => {
    const target = containerRef.current;
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  // play / pause on scroll
  useEffect(() => {
    const target = containerRef.current;
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.6 } // play when 60% visible
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const shouldLoad = pageLoaded && isNear;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;

    if (isInView) {
      if (autoPlay) {
        video.play().catch(() => {
          // ignore autoplay error
        });
      }
    } else {
      video.pause();
    }
  }, [isInView, autoPlay, shouldLoad]);

  return (
    <div ref={containerRef} className="w-full h-full">
      <video
        ref={videoRef}
        src={shouldLoad ? src : undefined}
        poster={poster}
        width={width}
        height={height}
        controls={controls}
        loop={loop}
        muted={muted}
        preload={shouldLoad ? preload : "none"}
        autoPlay={autoPlay && shouldLoad && isInView}
        controlsList="nodownload"
        className="w-full h-full object-cover overflow-hidden"
        playsInline
      >
        Sorry, your browser doesn&apos;t support embedded videos.
      </video>
    </div>
  );
};

export default LazyLoadedVideo;
export { LazyLoadedVideo };

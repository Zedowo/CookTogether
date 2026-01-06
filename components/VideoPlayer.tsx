"use client";
import { useEffect, useRef } from "react";

export default function VideoPlayer({ stream }: { stream: MediaStream }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

// muted prevents audio feedback for local preview;
// playsInline avoids forced fullscreen on mobile browsers
  return (
    <video
      ref={videoRef}
      autoPlay
      playsInline
      muted
      style={{ width: "300px", borderRadius: "8px" }}
    />
  ); 
}

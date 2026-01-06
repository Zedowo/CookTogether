"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import VideoPlayer from "@/components/VideoPlayer";

export default function RoomPage() {
  const { roomId } = useParams();
  const [stream, setStream] = useState<MediaStream | null>(null);

  // keeping media setup here so WebRTC peer logic can stay isolated later
  // connect to socket server and join room
  useEffect(() => { 
  let localStream: MediaStream;

  navigator.mediaDevices
    .getUserMedia({ video: true, audio: true })
    .then((mediaStream) => {
      localStream = mediaStream;
      setStream(mediaStream);
    })
    .catch((err) => {
      console.error("Failed to get media", err);
    });

// clean up camera/mic when leaving the room
  return () => {
    localStream?.getTracks().forEach(track => track.stop());
  };
}, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>Room: {roomId}</h1>

      {stream ? (
        <VideoPlayer stream={stream} />
      ) : (
        <p>Requesting camera access...</p>
      )}
    </div>
  );
}

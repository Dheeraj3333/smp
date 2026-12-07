"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react";
import { cn } from "@/lib/utils";

interface VideoShowcaseProps {
  videoUrl?: string;
  posterUrl: string;
  title: string;
  className?: string;
}

export function VideoShowcase({
  videoUrl,
  posterUrl,
  title,
  className,
}: VideoShowcaseProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const toggleFullscreen = () => {
    if (!videoRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      videoRef.current.requestFullscreen().catch(() => {});
    }
  };

  return (
    <div
      className={cn(
        "relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-[#141414] border border-white/10 shadow-2xl group aspect-[16/9] md:aspect-[21/9]",
        className
      )}
    >
      {videoUrl ? (
        <video
          ref={videoRef}
          src={videoUrl}
          poster={posterUrl}
          muted={isMuted}
          playsInline
          preload="metadata"
          // loop
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="relative w-full h-full">
          <Image
            src={posterUrl}
            alt={title}
            fill
            sizes="100vw"
            className="object-cover opacity-80 group-hover:opacity-90 transition-opacity duration-500"
          />
        </div>
      )}

      {/* Subtle Cinematic Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/20 to-[#0A0A0A]/40 pointer-events-none" />

      {/* Center Play/Pause Trigger if not playing or paused */}
      {!isPlaying && (
        <button
          onClick={togglePlay}
          aria-label="Play showreel"
          className="absolute inset-0 m-auto size-20 md:size-24 rounded-full bg-[#F3F1E8]/90 hover:bg-[#C8FF3D] text-[#0A0A0A] backdrop-blur-md flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 shadow-2xl z-20"
        >
          <Play className="size-8 md:size-10 fill-current translate-x-1" />
        </button>
      )}

      {/* Overlay Controls Bar */}
      <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <button
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            className="size-10 rounded-full bg-[#0A0A0A]/70 text-[#F3F1E8] hover:text-[#C8FF3D] backdrop-blur-md flex items-center justify-center transition-colors"
          >
            {isPlaying ? <Pause className="size-4" /> : <Play className="size-4" />}
          </button>
          <button
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            className="size-10 rounded-full bg-[#0A0A0A]/70 text-[#F3F1E8] hover:text-[#C8FF3D] backdrop-blur-md flex items-center justify-center transition-colors"
          >
            {isMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleFullscreen}
            aria-label="Fullscreen"
            className="size-10 rounded-full bg-[#0A0A0A]/70 text-[#F3F1E8] hover:text-[#C8FF3D] backdrop-blur-md flex items-center justify-center transition-colors"
          >
            <Maximize className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

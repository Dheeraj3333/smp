"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Sparkles,
  Send,
  Check,
  ChevronLeft,
  ChevronRight,
  Film,
  ArrowRight,
  EyeIcon,
  PlayCircleIcon,
} from "lucide-react";
import { StoryHighlight, storyHighlights, HighlightVideo } from "@/lib/data/reels";

interface StoryModalProps {
  highlight: StoryHighlight | null;
  onClose: () => void;
  onNavigateHighlight: (highlight: StoryHighlight) => void;
}

export function StoryModal({
  highlight,
  onClose,
  onNavigateHighlight,
}: StoryModalProps) {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progressPercent, setProgressPercent] = useState(0);
  const [isVideoLoading, setIsVideoLoading] = useState(true);
  const [replyText, setReplyText] = useState("");
  const [replySent, setReplySent] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  const videosList = highlight?.videos || highlight?.slides || [];
  const currentVideo: HighlightVideo | undefined = videosList[currentVideoIndex];

  // Reset on highlight change
  useEffect(() => {
    setCurrentVideoIndex(0);
    setProgressPercent(0);
    setReplySent(false);
    setIsVideoLoading(true);
  }, [highlight]);

  const handleNext = useCallback(() => {
    if (!highlight || videosList.length === 0) return;

    if (currentVideoIndex < videosList.length - 1) {
      setCurrentVideoIndex((prev) => prev + 1);
      setProgressPercent(0);
      setIsVideoLoading(true);
    } else {
      // Advance to next story highlight
      const currentHighlightIndex = storyHighlights.findIndex(
        (h) => h.id === highlight.id
      );
      if (currentHighlightIndex < storyHighlights.length - 1) {
        onNavigateHighlight(storyHighlights[currentHighlightIndex + 1]);
      } else {
        onClose();
      }
    }
  }, [highlight, currentVideoIndex, videosList.length, onNavigateHighlight, onClose]);

  const handlePrev = useCallback(() => {
    if (!highlight || videosList.length === 0) return;

    if (currentVideoIndex > 0) {
      setCurrentVideoIndex((prev) => prev - 1);
      setProgressPercent(0);
      setIsVideoLoading(true);
    } else {
      const currentHighlightIndex = storyHighlights.findIndex(
        (h) => h.id === highlight.id
      );
      if (currentHighlightIndex > 0) {
        onNavigateHighlight(storyHighlights[currentHighlightIndex - 1]);
      }
    }
  }, [highlight, currentVideoIndex, videosList.length, onNavigateHighlight]);

  // Video play/pause effect
  useEffect(() => {
    if (!videoRef.current) return;
    if (isPaused) {
      videoRef.current.pause();
    } else {
      videoRef.current.play().catch(() => {
        // Autoplay policy fallback: mute and play
        if (videoRef.current) {
          videoRef.current.muted = true;
          setIsMuted(true);
          videoRef.current.play().catch(() => { });
        }
      });
    }
  }, [isPaused, currentVideoIndex, highlight]);

  // Sync video time update with progress bar
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const duration = videoRef.current.duration || currentVideo?.duration || 10;
    if (duration > 0) {
      const percent = Math.min((current / duration) * 100, 100);
      setProgressPercent(percent);
    }
  };

  const handleVideoEnded = () => {
    handleNext();
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    setReplySent(true);
    setReplyText("");
    setTimeout(() => setReplySent(false), 3000);
  };

  if (!highlight || !currentVideo) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] bg-black/92 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 select-none"
      onClick={onClose}
    >
      {/* Outer Navigation Chevron Left */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          handlePrev();
        }}
        aria-label="Previous story"
        className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all transform hover:scale-110"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Outer Navigation Chevron Right */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          handleNext();
        }}
        aria-label="Next story"
        className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all transform hover:scale-110"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        data-cursor="button"
        aria-label="Close story"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Story Portrait Container (9:16 Instagram Story Aspect Ratio) */}
      <div
        onClick={(e) => e.stopPropagation()}
        onMouseDown={() => setIsPaused(true)}
        onMouseUp={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[9/16] max-h-[92vh] bg-[#0A0A0A] rounded-3xl overflow-hidden shadow-2xl flex flex-col border border-white/15"
      >
        {/* Real Portrait Video Element */}
        <div className="absolute inset-0 w-full h-full bg-black">
          <video
            ref={videoRef}
            key={currentVideo.id + currentVideo.videoUrl}
            src={currentVideo.videoUrl}
            poster={currentVideo.poster}
            autoPlay
            playsInline
            preload="metadata"
            muted={isMuted}
            onTimeUpdate={handleTimeUpdate}
            onEnded={handleVideoEnded}
            onLoadedData={() => setIsVideoLoading(false)}
            onWaiting={() => setIsVideoLoading(true)}
            onPlaying={() => setIsVideoLoading(false)}
            className="w-full h-full object-cover"
          />

          {/* Fallback Poster Backdrop if video is loading */}
          {isVideoLoading && (
            <div className="absolute inset-0 z-0">
              {
                currentVideo.poster &&
                <Image
                  src={currentVideo.poster}
                  alt={currentVideo.title}
                  fill
                  priority
                  className="object-cover opacity-60 filter blur-sm"
                />
              }
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-10 h-10 border-2 border-[#C8FF3D] border-t-transparent rounded-full animate-spin" />
              </div>
            </div>
          )}
        </div>

        {/* Gradient Vignette Overlays for Crisp Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-black/80 pointer-events-none z-10" />

        {/* Pause Indicator overlay when holding */}
        <AnimatePresence>
          {isPaused && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute inset-0 z-20 m-auto w-16 h-16 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white pointer-events-none shadow-xl"
            >
              <Pause className="w-8 h-8 fill-current" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Top Progress Segment Bars */}
        <div className="relative z-30 pt-3 px-3.5 flex items-center gap-1.5">
          {videosList.map((video, idx) => {
            let fillWidth = "0%";
            if (idx < currentVideoIndex) {
              fillWidth = "100%";
            } else if (idx === currentVideoIndex) {
              fillWidth = `${progressPercent}%`;
            }

            return (
              <div
                key={video.id}
                className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden backdrop-blur-sm"
              >
                <div
                  className="h-full bg-white transition-all duration-75"
                  style={{ width: fillWidth }}
                />
              </div>
            );
          })}
        </div>

        {/* Header with Account Avatar, Highlight Name & Sound Controls */}
        <div className="relative z-30 px-3.5 pt-3 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white/20 bg-[#EAE7DC]">
              <Image
                src="/images/smp_brand_logo.png"
                alt="SMP Production"
                fill
                className="object-contain p-0.5"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1 font-bold text-xs tracking-tight">
                <span>sm_production.in</span>
                <span className="w-3.5 h-3.5 rounded-full bg-[#C8FF3D] text-[#0A0A0A] flex items-center justify-center text-[8px] font-black">
                  ✓
                </span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-white/80">
                <span>{highlight.name}</span>
                <span>•</span>
                <span className="text-[#C8FF3D] font-mono font-medium flex items-center gap-0.5">
                  <Film className="w-2.5 h-2.5" />
                  Story Reel {currentVideoIndex + 1}/{videosList.length}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={toggleMute}
              className="p-2 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md transition-colors"
              aria-label={isMuted ? "Unmute story video" : "Mute story video"}
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-white/80" />
              ) : (
                <Volume2 className="w-4 h-4 text-[#C8FF3D]" />
              )}
            </button>
          </div>
        </div>

        {/* Interactive Tap Zones (Left 35% = Prev, Right 65% = Next) */}
        <div className="absolute inset-0 z-20 flex">
          <div
            onClick={handlePrev}
            className="w-[35%] h-full cursor-w-resize"
            title="Previous video"
          />
          <div
            onClick={handleNext}
            className="w-[65%] h-full cursor-e-resize"
            title="Next video"
          />
        </div>

        {/* Bottom Slide Content & Inquiry Action */}
        <div className="relative z-30 mt-auto p-4 sm:p-5 flex flex-col gap-3">
          <div className="flex flex-col gap-1 text-white drop-shadow-md">
            {/* {currentVideo.subtitle && (
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#C8FF3D]">
                {currentVideo.subtitle}
              </span>
            )}
            <h3 className="font-display font-bold text-lg sm:text-xl leading-tight">
              {currentVideo.title}
            </h3> */}
            <p className="text-xs text-white/90 leading-relaxed font-normal pt-0.5 line-clamp-3">
              {currentVideo.caption}
            </p>
          </div>

          {/* CTA Action Button */}
          {currentVideo.ctaText && (
            <a
              target="_blank"
              href={currentVideo.ctaLink || "/contact"}
              className="w-full py-2.5 px-4 rounded-xl bg-[#C8FF3D] text-[#0A0A0A] font-bold text-xs uppercase tracking-wider text-center hover:bg-white transition-colors shadow-lg flex items-center justify-center gap-1.5"
              data-cursor="button"
            >
              <Play className="w-3.5 h-3.5" />
              {currentVideo.ctaText}
            </a>
          )}

          {/* Quick Reply Form */}
          {/* <form onSubmit={handleSendReply} className="flex items-center gap-2 pt-1">
            <input
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder={`Reply to ${highlight.name}...`}
              className="flex-1 bg-black/60 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 text-xs text-white placeholder:text-white/60 focus:outline-none focus:border-[#C8FF3D]"
            />
            <button
              type="submit"
              className="p-2 rounded-full bg-white/20 hover:bg-[#C8FF3D] hover:text-[#0A0A0A] text-white transition-colors shrink-0"
              aria-label="Send message"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form> */}

          {/* Reply Sent Notification */}
          {/* <AnimatePresence>
            {replySent && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="bg-[#C8FF3D] text-[#0A0A0A] text-[11px] font-bold py-1.5 px-3 rounded-lg text-center flex items-center justify-center gap-1 shadow-lg"
              >
                <Check className="w-3 h-3 stroke-[3]" />
                Inquiry sent to SMP production team!
              </motion.div>
            )}
          </AnimatePresence> */}
        </div>
      </div>
    </motion.div>
  );
}

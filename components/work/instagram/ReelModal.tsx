"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Reel } from "@/lib/data/reels";

interface ReelModalProps {
  reel: Reel | null;
  reels: Reel[];
  onClose: () => void;
  onNavigate: (reel: Reel) => void;
}

export function ReelModal({ reel, reels, onClose, onNavigate }: ReelModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [commentInput, setCommentInput] = useState("");
  const [comments, setComments] = useState<any[]>([]);
  const [showHeartBurst, setShowHeartBurst] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (reel) {
      setLikeCount(reel.likes);
      setIsLiked(false);
      setComments(reel.comments || []);
      setIsPlaying(true);
      setProgress(0);
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => { });
      }
    }
  }, [reel]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (!reel) return;
      const currentIndex = reels.findIndex((r) => r.id === reel.id);
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        if (currentIndex < reels.length - 1) onNavigate(reels[currentIndex + 1]);
      }
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        if (currentIndex > 0) onNavigate(reels[currentIndex - 1]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [reel, reels, onClose, onNavigate]);

  const togglePlayPause = () => {
    if (!videoRef.current) {
      setIsPlaying(!isPlaying);
      return;
    }
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.duration) {
      const currentProgress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(currentProgress);
    }
  };

  if (!reel) return null;

  const currentIndex = reels.findIndex((r) => r.id === reel.id);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < reels.length - 1;

  const handleLikeToggle = () => {
    if (!isLiked) {
      setIsLiked(true);
      setLikeCount((prev) => prev + 1);
      setShowHeartBurst(true);
      setTimeout(() => setShowHeartBurst(false), 900);
    } else {
      setIsLiked(false);
      setLikeCount((prev) => prev - 1);
    }
  };

  const handleDoubleTap = () => {
    if (!isLiked) {
      setIsLiked(true);
      setLikeCount((prev) => prev + 1);
    }
    setShowHeartBurst(true);
    setTimeout(() => setShowHeartBurst(false), 900);
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;

    const newComment = {
      id: `c-user-${Date.now()}`,
      username: "you",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop",
      text: commentInput.trim(),
      timeAgo: "Just now",
      likes: 1,
    };

    setComments([newComment, ...comments]);
    setCommentInput("");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6 select-none overflow-y-auto"
      onClick={onClose}
    >
      {/* Close button (Fixed in top right corner for easy tapping on both mobile & desktop) */}
      <button
        onClick={onClose}
        className="fixed top-3 right-3 sm:top-5 sm:right-5 z-[10000] p-2.5 rounded-full bg-black/70 hover:bg-black/90 text-white backdrop-blur-md border border-white/20 transition-all shadow-2xl"
        data-cursor="button"
        aria-label="Close reel player"
      >
        <X className="w-5 h-5 stroke-[2.5]" />
      </button>

      {/* Desktop Reel Switcher Arrows */}
      {hasPrev && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNavigate(reels[currentIndex - 1]);
          }}
          className="hidden lg:flex fixed left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md border border-white/20 transition-all shadow-2xl z-[10000]"
          title="Previous Reel (Arrow Up / Left)"
          data-cursor="button"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
      {hasNext && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNavigate(reels[currentIndex + 1]);
          }}
          className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md border border-white/20 transition-all shadow-2xl z-[10000]"
          title="Next Reel (Arrow Down / Right)"
          data-cursor="button"
        >
          <ChevronDown className="w-6 h-6" />
        </button>
      )}

      {/* Modal Container: Scrollable on mobile after full-height 9:16 video; side-by-side fixed on desktop */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[420px] md:max-w-5xl bg-[#F3F1E8] rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col md:flex-row border border-[#0A0A0A]/15 my-auto max-h-[94vh] md:max-h-[88vh] overflow-y-auto md:overflow-hidden"
      >
        {/* Left Column: 9:16 Full Aspect Ratio Video Player Container */}
        <div
          onClick={togglePlayPause}
          onDoubleClick={handleDoubleTap}
          className="relative w-full md:w-[400px] lg:w-[440px] shrink-0 aspect-[9/16] bg-black flex items-center justify-center overflow-hidden cursor-pointer group rounded-t-2xl md:rounded-t-none md:rounded-l-3xl"
        >
          {reel.videoUrl ? (
            <video
              ref={videoRef}
              src={reel.videoUrl}
              poster={reel.thumbnail}
              playsInline
              preload="metadata"
              autoPlay
              loop
              muted={isMuted}
              onTimeUpdate={handleTimeUpdate}
              className="w-full min-h-full object-cover bg-black"
            />
          ) : (
            <Image
              src={reel.thumbnail}
              alt={reel.title}
              fill
              priority
              className="object-cover"
            />
          )}

          {/* Dark Overlay for controls visibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

          {/* Heart Burst Animation on Double Tap */}
          <AnimatePresence>
            {showHeartBurst && (
              <motion.div
                initial={{ opacity: 0, scale: 0.3 }}
                animate={{ opacity: 1, scale: 1.3 }}
                exit={{ opacity: 0, scale: 1.6 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute z-30 pointer-events-none text-red-500 drop-shadow-2xl"
              >
                <Heart className="w-24 h-24 fill-current" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Top Video Header */}
          <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between text-white text-xs">
            <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
              <span className="w-2 h-2 rounded-full bg-[#C8FF3D] animate-pulse" />
              <span className="font-bold tracking-wider uppercase text-[9px]">VIDEO REEL</span>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsMuted(!isMuted);
              }}
              className="p-2 rounded-full bg-black/60 backdrop-blur-md text-white hover:bg-black/80 transition-colors border border-white/15"
              aria-label={isMuted ? "Unmute video" : "Mute video"}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#C8FF3D]" />}
            </button>
          </div>

          {/* Center Play/Pause Toggle Indicator */}
          <div
            className={`absolute z-10 w-16 h-16 rounded-full bg-black/50 backdrop-blur-md text-white flex items-center justify-center transition-opacity pointer-events-none ${
              !isPlaying ? "opacity-100 scale-100" : "opacity-0 scale-90 group-hover:opacity-60"
            }`}
          >
            {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
          </div>

          {/* Bottom Audio Pill & Progress Bar */}
          <div className="absolute bottom-3 left-3.5 right-3.5 z-20 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-white/90 text-xs bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 w-fit">
              <Volume2 className="w-3.5 h-3.5 text-[#C8FF3D] shrink-0" />
              <span className="truncate max-w-[200px] text-[11px] font-medium">{reel.audioTrack}</span>
            </div>

            {/* Video Progress Bar */}
            <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#C8FF3D] rounded-full transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right Column: Details, Caption, Client Outcome, Comments & Action Bar */}
        <div className="w-full md:flex-1 flex flex-col md:h-full bg-[#F3F1E8] shrink-0 md:shrink md:overflow-hidden">
          {/* Header */}
          <div className="p-3.5 sm:p-4 md:p-5 flex items-center justify-between border-b border-[#0A0A0A]/10 bg-[#EAE7DC]/50 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[#0A0A0A]/15 bg-[#EAE7DC]">
                <Image
                  src="/images/smp_brand_logo.png"
                  alt="SMP Production"
                  fill
                  className="object-contain p-1"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1 font-bold text-xs sm:text-sm text-[#0A0A0A]">
                  <span>sm_production.in</span>
                  <span className="w-3.5 h-3.5 rounded-full bg-[#0A0A0A] text-[#C8FF3D] flex items-center justify-center text-[8px]">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                </div>
                <span className="text-[10px] sm:text-[11px] text-[#77756D]">{reel.client}</span>
              </div>
            </div>

            <Link
              href="/contact"
              className="px-3 py-1.5 text-xs font-bold rounded-xl bg-[#C8FF3D] text-[#0A0A0A] hover:bg-[#C8FF3D]/85 transition-all shadow-sm flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3" />
              Book Shoot
            </Link>
          </div>

          {/* Body: Caption, Client Outcome & Comments */}
          <div className="p-3.5 sm:p-4 md:p-5 flex flex-col gap-3.5 text-xs sm:text-sm text-[#0A0A0A] md:flex-1 md:overflow-y-auto">
            {/* Caption & Tags */}
            <div className="flex flex-col gap-1.5 pb-3 border-b border-[#0A0A0A]/10">
              <p className="leading-relaxed font-normal text-xs sm:text-sm">
                <strong className="font-semibold mr-1.5">sm_production.in</strong>
                {reel.caption}
              </p>
              <div className="flex flex-wrap gap-1.5 text-[11px] sm:text-xs text-[#0A0A0A]/70 font-medium pt-1">
                {reel.tags.map((tag) => (
                  <span key={tag} className="hover:underline cursor-pointer">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Client Outcome Metric Card */}
            {reel.clientOutcome && (
              <div className="p-3 rounded-2xl bg-[#EAE7DC]/80 border border-[#0A0A0A]/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#0A0A0A] text-[#C8FF3D] flex items-center justify-center shrink-0">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] sm:text-xs text-[#77756D] font-medium">{reel.clientOutcome.label}</span>
                    <span className="text-[10px] sm:text-[11px] text-[#0A0A0A]/80 font-normal">{reel.clientOutcome.deliverable}</span>
                  </div>
                </div>
                <span className="font-display font-bold text-sm sm:text-base text-[#0A0A0A] bg-[#C8FF3D] px-2 py-0.5 rounded-lg shrink-0">
                  {reel.clientOutcome.metric}
                </span>
              </div>
            )}

            {/* Comments Section */}
            <div className="flex flex-col gap-2.5 pt-1">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#77756D]">
                Comments ({comments.length})
              </span>
              {comments.map((c) => (
                <div key={c.id} className="flex items-start gap-2.5 text-xs">
                  <div className="relative w-6 h-6 sm:w-7 sm:h-7 rounded-full overflow-hidden shrink-0 border border-[#0A0A0A]/10">
                    <Image src={c.avatar} alt={c.username} fill className="object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-center gap-1.5">
                      <strong className="font-semibold text-[#0A0A0A] text-[11px] sm:text-xs">{c.username}</strong>
                      <span className="text-[9px] sm:text-[10px] text-[#77756D]">{c.timeAgo}</span>
                    </div>
                    <p className="text-[#0A0A0A]/90 pt-0.5 text-[11px] sm:text-xs">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Bar & Comment Input */}
          <div className="p-3 sm:p-4 border-t border-[#0A0A0A]/10 bg-[#EAE7DC]/50 flex flex-col gap-2.5 shrink-0">
            {/* Interaction Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={handleLikeToggle}
                  className="flex items-center gap-1.5 text-xs font-semibold hover:opacity-80 transition-opacity"
                  data-cursor="button"
                >
                  <Heart
                    className={`w-4.5 h-4.5 transition-colors ${
                      isLiked ? "text-red-500 fill-red-500" : "text-[#0A0A0A]"
                    }`}
                  />
                  <span>{(likeCount / 1000).toFixed(1)}k</span>
                </button>

                <button
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#0A0A0A] hover:opacity-80 transition-opacity"
                  data-cursor="button"
                >
                  <MessageCircle className="w-4.5 h-4.5" />
                  <span>{comments.length}</span>
                </button>

                <button
                  onClick={handleShare}
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#0A0A0A] hover:opacity-80 transition-opacity relative"
                  data-cursor="button"
                >
                  <Share2 className="w-4.5 h-4.5" />
                  {copiedLink && (
                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#0A0A0A] text-[#F3F1E8] text-[10px] px-2 py-0.5 rounded-md whitespace-nowrap">
                      Copied!
                    </span>
                  )}
                </button>
              </div>

              <button
                onClick={() => setIsSaved(!isSaved)}
                className="text-[#0A0A0A] hover:opacity-80 transition-opacity"
                data-cursor="button"
              >
                <Bookmark className={`w-4.5 h-4.5 ${isSaved ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Comment Input Form */}
            <form onSubmit={handleAddComment} className="flex items-center gap-2 pt-0.5">
              <input
                type="text"
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="Add a comment or ask about shoot..."
                className="flex-1 bg-[#F3F1E8] border border-[#0A0A0A]/15 rounded-xl px-3 py-1.5 text-xs text-[#0A0A0A] placeholder:text-[#77756D] focus:outline-none focus:border-[#0A0A0A]"
              />
              <button
                type="submit"
                disabled={!commentInput.trim()}
                className="px-3 py-1.5 text-xs font-bold rounded-xl bg-[#0A0A0A] text-[#F3F1E8] disabled:opacity-40 transition-opacity"
              >
                Post
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

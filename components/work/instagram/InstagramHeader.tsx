"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  ChevronLeft,
  MoreHorizontal,
  Share2,
  ExternalLink,
  Send,
  UserCheck,
  UserPlus,
  MailBadge,
  Link2,
  Sparkles,
} from "lucide-react";

interface InstagramHeaderProps {
  onStoryClick: (slug: string) => void;
  postsCount: number;
}

export function InstagramHeader({ onStoryClick, postsCount }: InstagramHeaderProps) {
  const [isFollowing, setIsFollowing] = useState(false);
  const [copiedToast, setCopiedToast] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText("https://instagram.com/sm_production.in");
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2500);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-6 pb-6 md:pb-10">
      {/* ========================================================================= */}
      {/* 1. MOBILE-ONLY INSTAGRAM APP HEADER (< md)                                */}
      {/* ========================================================================= */}
      <div className="flex md:hidden flex-col gap-4">
        {/* Mobile Top Navigation Bar */}
        <div className="flex items-center justify-between py-2 border-b border-[#0A0A0A]/10 -mx-4 px-4 sticky top-16 bg-[#F3F1E8]/95 backdrop-blur-md z-30">
          <Link
            href="/"
            className="p-1 -ml-1 text-[#0A0A0A] hover:opacity-70 transition-opacity"
            aria-label="Back to home"
          >
            <ChevronLeft className="w-7 h-7 stroke-[2.2]" />
          </Link>

          <div className="flex items-center gap-1.5 font-bold text-base text-[#0A0A0A] tracking-tight">
            <span>sm_production.in</span>
            <span className="w-3.5 h-3.5 rounded-full bg-[#0A0A0A] text-[#C8FF3D] flex items-center justify-center text-[8px]">
              <Check className="w-2.5 h-2.5 stroke-[3]" />
            </span>
          </div>

          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1.5 -mr-1 text-[#0A0A0A] hover:opacity-70 transition-opacity"
            aria-label="Menu"
          >
            <MoreHorizontal className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Row 1: Profile Avatar + 3 Stats Columns */}
        <div className="flex items-center justify-between gap-4 pt-1">
          {/* Story Ring Avatar */}
          <div className="relative shrink-0">
            <button
              onClick={() => onStoryClick("doctors")}
              className="relative block rounded-full p-[2.5px] bg-[conic-gradient(from_45deg,#FFD600,#FF7A00,#FF0169,#D300C5,#7638FA,#FFD600)] hover:scale-105 transition-all duration-300 focus:outline-none"
              title="Watch SMP Highlights"
              data-cursor="button"
            >
              <div className="relative w-20 h-20 rounded-full overflow-hidden bg-[#EAE7DC] border-2 border-[#F3F1E8] flex items-center justify-center shadow-inner">
                <Image
                  src="/images/smp_brand_logo.png"
                  alt="SMP Production"
                  fill
                  priority
                  className="object-contain p-2 scale-150 translate-y-1"
                />
              </div>
              <span className="absolute bottom-0 right-1 bg-[#C8FF3D] text-[#0A0A0A] text-[7px] font-bold px-1.5 py-0.2 rounded-full uppercase tracking-wider border border-[#0A0A0A]/20 shadow-sm">
                STORY
              </span>
            </button>
          </div>

          {/* 3 Stats Columns: Posts, Views Reach, Client Retention */}
          <div className="flex-1 flex items-center justify-around text-center">
            <div className="flex flex-col items-center">
              <span className="font-bold text-[#0A0A0A] text-base font-display">{postsCount}</span>
              <span className="text-xs text-[#77756D] lowercase">posts</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-bold text-[#0A0A0A] text-base font-display">14.2M</span>
              <span className="text-xs text-[#77756D] lowercase">reach</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-bold text-[#0A0A0A] text-base font-display">98%</span>
              <span className="text-xs text-[#77756D] lowercase">retention</span>
            </div>
          </div>
        </div>

        {/* Mobile Row 2: Bio & Description */}
        <div className="flex flex-col gap-1 text-xs leading-relaxed text-[#0A0A0A]">
          <h2 className="font-bold font-display text-sm text-[#0A0A0A]">
            SMP PRODUCTION
          </h2>
          <span className="text-[#77756D] text-[11px] font-medium">
            Agency • Video Production & Digital Engineering
          </span>

          <p className="text-[#0A0A0A]/90 pt-1">
            🎬 Video Editing | Creative Direction | Full-Stack Development
            <br />
            📹 Reels • Commercials • High-Performing Websites • Custom Software
          </p>

          <a
            href="https://instagram.com/sm_production.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-blue-600 hover:underline font-medium text-xs pt-0.5"
          >
            <Link2 className="w-3.5 h-3.5 rotate-45 shrink-0" />
            <span>instagram.com/sm_production.in</span>
          </a>

          <div className="flex items-center gap-2 pt-1 text-[11px] text-[#77756D]">
            <div className="flex -space-x-2 shrink-0">
              <div className="w-5 h-5 rounded-full border border-[#F3F1E8] overflow-hidden relative bg-[#0A0A0A]">
                <Image
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop"
                  alt="Follower"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="w-5 h-5 rounded-full border border-[#F3F1E8] overflow-hidden relative bg-[#0A0A0A]">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop"
                  alt="Follower"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="w-5 h-5 rounded-full border border-[#F3F1E8] overflow-hidden relative bg-[#0A0A0A]">
                <Image
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop"
                  alt="Follower"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <span className="truncate">
              Followed by <strong className="text-[#0A0A0A]">___kunalsingh__</strong>,{" "}
              <strong className="text-[#0A0A0A]">sonu_mndl6969</strong> and 120+ partners
            </span>
          </div>
        </div>

        {/* Mobile Row 3: Action Buttons */}
        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={() => setIsFollowing(!isFollowing)}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 ${
              isFollowing
                ? "bg-[#EAE7DC] text-[#0A0A0A] hover:bg-[#EAE7DC]/80 border border-[#0A0A0A]/10"
                : "bg-[#0A0A0A] text-[#F3F1E8] hover:bg-[#0A0A0A]/90 shadow-sm"
            }`}
            data-cursor="button"
          >
            {isFollowing ? (
              <>
                <UserCheck className="w-3.5 h-3.5" />
                <span>Following ⌵</span>
              </>
            ) : (
              <>
                <UserPlus className="w-3.5 h-3.5" />
                <span>Follow</span>
              </>
            )}
          </button>

          <Link
            href="/contact"
            className="flex-1 py-2 px-3 rounded-lg bg-[#EAE7DC] text-[#0A0A0A] hover:bg-[#EAE7DC]/80 transition-all border border-[#0A0A0A]/10 flex items-center justify-center gap-1.5 text-xs font-semibold shadow-sm"
            data-cursor="button"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Message</span>
          </Link>
{/* 
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 rounded-lg bg-[#EAE7DC] hover:bg-[#EAE7DC]/80 text-[#0A0A0A] border border-[#0A0A0A]/10 transition-colors flex items-center justify-center"
              aria-label="Profile options"
              data-cursor="button"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div> */}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. ORIGINAL DESKTOP HEADER (>= md)                                        */}
      {/* ========================================================================= */}
      <div className="hidden md:flex flex-col gap-6">
        <div className="flex flex-row items-center gap-10 md:gap-14">
          {/* Avatar with Animated Instagram Story Gradient Ring */}
          <div className="relative group shrink-0">
            <button
              onClick={() => onStoryClick("doctors")}
              className="relative block rounded-full p-[3.5px] bg-[conic-gradient(from_45deg,#FFD600,#FF7A00,#FF0169,#D300C5,#7638FA,#FFD600)] hover:scale-105 transition-all duration-300 focus:outline-none scale-110"
              title="Watch SMP Highlights"
              data-cursor="button"
            >
              <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden bg-[#EAE7DC] border-2 border-[#F3F1E8] flex items-center justify-center shadow-inner">
                <Image
                  src="/images/smp_brand_logo.png"
                  alt="SMP Production"
                  fill
                  priority
                  className="object-contain p-3 scale-175 translate-y-1.5"
                />
              </div>
              {/* Active Story indicator badge */}
              <span className="absolute bottom-1 right-2 bg-[#C8FF3D] text-[#0A0A0A] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border border-[#0A0A0A]/20 shadow-sm">
                STORY
              </span>
            </button>
          </div>

          {/* Profile Details & Bio */}
          <div className="flex-1 flex flex-col gap-5 w-full">
            {/* Username + Subtitle */}
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] tracking-tight">
                  sm_production.in
                </h1>
                <span
                  className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#0A0A0A] text-[#C8FF3D]"
                  title="Verified Agency Profile"
                >
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
              </div>
              <span className="font-semibold font-display text-[14px] mt-2 block text-[#0A0A0A]">
                SMP | Social Media & Video Production
              </span>
            </div>

            {/* Stats Row */}
            <div className="flex items-center gap-10 text-sm">
              <div>
                <span className="font-bold text-[#0A0A0A] text-lg font-display">{postsCount}</span>{" "}
                <span className="text-[#77756D]">posts</span>
              </div>
              <div>
                <span className="font-bold text-[#0A0A0A] text-lg font-display">14.2M</span>{" "}
                <span className="text-[#77756D]">views reach</span>
              </div>
              <div>
                <span className="font-bold text-[#0A0A0A] text-lg font-display">98%</span>{" "}
                <span className="text-[#77756D]">client retention</span>
              </div>
            </div>

            {/* Bio Section */}
            <div className="flex flex-col gap-1 text-sm leading-relaxed text-[#0A0A0A]">
              <p className="text-[#0A0A0A]/90">
                🎬 VideoGrapher | Software Developer | Social Media Managers
                <br />
                📹 Reels | Promos | Brand Videos | Website | Custom Production
              </p>

              {/* Social Proof / Followed By */}
              <div className="flex items-center gap-2.5 pt-2 text-xs text-[#77756D]">
                <div className="flex -space-x-2 shrink-0">
                  <div className="w-6 h-6 rounded-full border-2 border-[#F3F1E8] overflow-hidden relative bg-[#0A0A0A]">
                    <Image
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop"
                      alt="Follower avatar"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="w-6 h-6 rounded-full border-2 border-[#F3F1E8] overflow-hidden relative bg-[#0A0A0A]">
                    <Image
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop"
                      alt="Follower avatar"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="w-6 h-6 rounded-full border-2 border-[#F3F1E8] overflow-hidden relative bg-[#0A0A0A]">
                    <Image
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop"
                      alt="Follower avatar"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <span>
                  Followed by <strong className="text-[#0A0A0A]">___kunalsingh__</strong>,{" "}
                  <strong className="text-[#0A0A0A]">sonu_mndl6969</strong> and 120+ brand partners
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Follow & Action Buttons Row */}
        <div className="flex items-center gap-3">
          {/* Follow Button */}
          <button
            onClick={() => setIsFollowing(!isFollowing)}
            className={`px-5 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 grow ${
              isFollowing
                ? "bg-[#0A0A0A]/10 text-[#0A0A0A] hover:bg-[#0A0A0A]/15 border border-[#0A0A0A]/10"
                : "bg-blue-500 text-[#F3F1E8] hover:bg-blue-600 shadow-sm"
            }`}
            data-cursor="button"
          >
            {isFollowing ? (
              <>
                <UserCheck className="w-4 h-4" />
                <span>Following</span>
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4" />
                <span>Follow</span>
              </>
            )}
          </button>

          {/* Message / Book Shoot Button */}
          <Link
            href="/contact"
            className="px-5 py-2.5 text-sm grow font-semibold rounded-xl bg-[#EAE7DC] text-[#0A0A0A] hover:bg-[#EAE7DC]/90 transition-all border border-[#0A0A0A]/10 flex items-center justify-center gap-2 shadow-sm"
            data-cursor="button"
          >
            <Send className="w-4 h-4" />
            <span>Message</span>
          </Link>

          {/* Book Shoot Highlight CTA Button */}
          {/* <Link
            href="/contact"
            className="px-5 py-2.5 text-sm font-bold rounded-xl bg-[#C8FF3D] text-[#0A0A0A] hover:bg-[#C8FF3D]/90 transition-all border border-[#0A0A0A]/15 flex items-center justify-center gap-1.5 shadow-sm"
            data-cursor="button"
          >
            <Sparkles className="w-4 h-4" />
            <span>Book Shoot</span>
          </Link> */}

          {/* Share / Options Menu Button */}
          {/* <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2.5 rounded-xl bg-[#EAE7DC]/80 hover:bg-[#EAE7DC] text-[#0A0A0A] border border-[#0A0A0A]/10 transition-colors flex items-center justify-center"
              aria-label="Profile options"
              data-cursor="button"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div> */}
        </div>
      </div>

      {/* Shared Dropdown Menu (for both mobile and desktop triggers) */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            className="fixed md:absolute right-4 md:right-0 top-24 md:top-full mt-2 w-56 bg-[#F3F1E8] border border-[#0A0A0A]/15 rounded-2xl shadow-2xl p-2 z-50 flex flex-col gap-1 text-xs font-medium text-[#0A0A0A]"
          >
            <button
              onClick={() => {
                handleShare();
                setShowMenu(false);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#EAE7DC] transition-colors text-left"
            >
              <Share2 className="w-3.5 h-3.5" />
              Copy Profile Link
            </button>
            <a
              href="https://instagram.com/sm_production.in"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#EAE7DC] transition-colors text-left"
              onClick={() => setShowMenu(false)}
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Open in Instagram
            </a>
            <Link
              href="/contact"
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#C8FF3D] transition-colors text-left font-semibold"
              onClick={() => setShowMenu(false)}
            >
              <MailBadge className="w-3.5 h-3.5" />
              Book Production Shoot
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Copy Toast Notification */}
      <AnimatePresence>
        {copiedToast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-[#0A0A0A] text-[#F3F1E8] text-xs font-semibold px-4 py-2.5 rounded-full shadow-2xl z-50 flex items-center gap-2 border border-[#C8FF3D]/30"
          >
            <Check className="w-3.5 h-3.5 text-[#C8FF3D]" />
            Instagram link copied to clipboard!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

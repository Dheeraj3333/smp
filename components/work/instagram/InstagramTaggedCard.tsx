"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote, Eye, Heart, Check, Sparkles } from "lucide-react";
import { TaggedPost } from "@/lib/data/reels";

interface InstagramTaggedCardProps {
  post: TaggedPost;
  index: number;
}

export function InstagramTaggedCard({ post, index }: InstagramTaggedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="flex flex-col bg-[#EAE7DC]/60 hover:bg-[#EAE7DC] border border-[#0A0A0A]/10 rounded-2xl overflow-hidden transition-all duration-300 shadow-sm"
    >
      {/* Client Header */}
      <div className="p-4 flex items-center justify-between border-b border-[#0A0A0A]/10 bg-[#F3F1E8]/50">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#0A0A0A]/15 bg-[#0A0A0A]">
            <Image
              src={post.clientAvatar}
              alt={post.clientName}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 font-bold text-xs text-[#0A0A0A]">
              <span>{post.clientHandle}</span>
              <span className="w-3.5 h-3.5 rounded-full bg-[#0A0A0A] text-[#C8FF3D] flex items-center justify-center text-[8px]">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
              </span>
            </div>
            <span className="text-[11px] text-[#77756D]">{post.service}</span>
          </div>
        </div>

        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#C8FF3D] text-[#0A0A0A] border border-[#0A0A0A]/10">
          {post.results}
        </span>
      </div>

      {/* Visual Thumbnail */}
      <div className="relative aspect-video w-full bg-[#0A0A0A] overflow-hidden">
        <Image
          src={post.thumbnail}
          alt={post.clientName}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white text-xs font-semibold">
          <Eye className="w-3.5 h-3.5 text-[#C8FF3D]" />
          <span>{post.views} views</span>
        </div>
      </div>

      {/* Client Testimonial Quote */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="relative">
          <Quote className="w-5 h-5 text-[#0A0A0A]/20 absolute -top-1 -left-1" />
          <p className="text-xs text-[#0A0A0A]/90 italic leading-relaxed pl-5">
            "{post.quote}"
          </p>
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#77756D] pt-2 border-t border-[#0A0A0A]/10">
          <span className="font-semibold text-[#0A0A0A]">{post.clientName}</span>
          <span className="flex items-center gap-1">
            <Heart className="w-3 h-3 text-red-500 fill-red-500" />
            {(post.likes / 1000).toFixed(1)}k
          </span>
        </div>
      </div>
    </motion.div>
  );
}

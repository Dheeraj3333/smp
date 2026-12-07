import rawStoryHighlights from "./storyHighlights.json";
import rawContentProjects from "./contentProjects.json";
import rawTechProjects from "./techProjects.json";
import { getR2VideoUrl } from "@/lib/config/r2";

export type NicheCategory =
  | "Chefs"
  | "Doctors"
  | "Interior"
  | "PG_room"
  | "Cafes"
  | "Influencers"
  | "Events"
  | "Websites"
  | "Software"
  | "Agency"
  | string;

export interface ReelComment {
  id: string;
  username: string;
  avatar: string;
  text: string;
  timeAgo: string;
  likes: number;
}

export interface HighlightVideo {
  id: string;
  title: string;
  subtitle?: string;
  videoUrl: string;
  poster: string;
  caption: string;
  duration?: number;
  ctaText?: string;
  ctaLink?: string;
}

// Backward compatibility type alias
export type StorySlide = HighlightVideo;

export interface StoryHighlight {
  id: string;
  name: string;
  slug: string;
  coverImage: string;
  category: NicheCategory;
  videos: HighlightVideo[];
  slides?: HighlightVideo[];
}

export interface Reel {
  id: string;
  slug: string;
  title: string;
  client: string;
  clientHandle?: string;
  category: NicheCategory;
  thumbnail: string;
  videoUrl?: string;
  views: string;
  viewCountRaw: number;
  likes: number;
  commentsCount: number;
  audioTrack: string;
  caption: string;
  tags: string[];
  pinned?: boolean;
  aspectRatio: "9:16" | "1:1" | "4:5";
  clientOutcome?: {
    metric: string;
    label: string;
    deliverable: string;
  };
  comments: ReelComment[];
  relatedCaseStudySlug?: string;
}

export interface TaggedPost {
  id: string;
  clientName: string;
  clientHandle: string;
  clientAvatar: string;
  thumbnail: string;
  quote: string;
  service: string;
  results: string;
  views: string;
  likes: number;
}

// Story Highlights loaded dynamically from JSON file and resolved through R2 delivery helper
export const storyHighlights: StoryHighlight[] = (rawStoryHighlights as Array<{
  id: string;
  name: string;
  slug: string;
  category: string;
  coverImage: string;
  videos: HighlightVideo[];
}>).map((h) => {
  const resolvedVideos = (h.videos || []).map((v) => ({
    ...v,
    videoUrl: getR2VideoUrl(v.videoUrl),
    poster: getR2VideoUrl(v.poster),
  }));
  return {
    ...h,
    category: h.category,
    coverImage: getR2VideoUrl(h.coverImage),
    videos: resolvedVideos,
    slides: resolvedVideos, // alias for backwards compatibility
  };
});

// Content / Reel projects loaded from JSON and resolved through R2 delivery helper
export const contentProjects: Reel[] = (rawContentProjects as Reel[]).map((p) => ({
  ...p,
  videoUrl: p.videoUrl ? getR2VideoUrl(p.videoUrl) : undefined,
  thumbnail: p.thumbnail && getR2VideoUrl(p.thumbnail),
}));

// Websites & Softwares video projects loaded from JSON and resolved through R2 delivery helper
export const techProjects: Reel[] = (rawTechProjects as Reel[]).map((p) => ({
  ...p,
  videoUrl: p.videoUrl ? getR2VideoUrl(p.videoUrl) : undefined,
  thumbnail: p.thumbnail && getR2VideoUrl(p.thumbnail),
}));

// Default alias for backwards compatibility
export const reelsData: Reel[] = contentProjects;

export const taggedPostsData: TaggedPost[] = [
  {
    id: "tag-1",
    clientName: "Dr. Deepika",
    clientHandle: "@dr_sharma_clinic",
    clientAvatar: "https://images.unsplash.com/photo-1594824813500-244243f11d13?q=80&w=200&auto=format&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop",
    quote: "SMP transformed our patient communication completely. Our consultations jumped 340% within the first two months.",
    service: "Healthcare Reel Production",
    results: "+340% Appointments",
    views: "185K",
    likes: 2400,
  },
  {
    id: "tag-2",
    clientName: "Rohan Varma",
    clientHandle: "@nomad_coffeebar",
    clientAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=800&auto=format&fit=crop",
    quote: "The aesthetic video quality and pacing they bring is unmatched in Delhi. People literally walk in holding their phones showing their reels.",
    service: "F&B Social Media & Reels",
    results: "100% Weekend Capacity",
    views: "92K",
    likes: 1850,
  },
  {
    id: "tag-3",
    clientName: "Sanya Malhotra",
    clientHandle: "@stratadesign",
    clientAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    quote: "Their team understands architectural scale, texture, and light better than any standard video agency we've ever hired.",
    service: "Interior Architecture Cinema",
    results: "+210% Design Inquiries",
    views: "110K",
    likes: 2100,
  },
  {
    id: "tag-4",
    clientName: "Karan Singhal",
    clientHandle: "@kuro_studio",
    clientAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
    quote: "SMP built our entire social media presence from scratch. Every apparel drop now sells out in under an hour.",
    service: "D2C Brand Strategy & Video",
    results: "1.2M Community Reach",
    views: "340K",
    likes: 5600,
  },
  {
    id: "tag-5",
    clientName: "Chef Marco Viviani",
    clientHandle: "@chef_marcoviviani",
    clientAvatar: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=200&auto=format&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop",
    quote: "The culinary cinematography and sound design capturing live fire and plate presentation brought us 6-week advance table bookings.",
    service: "Chef Masterclass & Reel Production",
    results: "100% Sold-Out Tables",
    views: "420K",
    likes: 38400,
  },
  {
    id: "tag-6",
    clientName: "Aman Sehgal",
    clientHandle: "@sunburn_experience",
    clientAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800&auto=format&fit=crop",
    quote: "SMP captures live concert energy and festival madness like no other. Our festival ticket launch sold out Phase 1 in 15 minutes.",
    service: "Festival & Event Aftermovie Cinema",
    results: "3.4M Reel Impressions",
    views: "580K",
    likes: 62000,
  }
];

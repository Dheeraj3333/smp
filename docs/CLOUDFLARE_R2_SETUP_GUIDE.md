# Cloudflare R2 Video Storage & Folder Structure Guide

This guide explains the exact folder layout, file names, and configuration in your Cloudflare R2 bucket so that **SMP Production** streams all portfolio videos without changing any application code.

---

## 1. Quick Setup & Public Access

1. **Log in to Cloudflare** → Go to **R2 Object Storage** → Open your bucket.
2. Go to **Settings** → **Public access**.
3. Enable either:
   - **Custom Domain** (e.g., `https://videos.smpproduction.in` or `https://cdn.smpproduction.in`) — *(Recommended for production)*
   - **R2.dev subdomain** (e.g., `https://pub-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx.r2.dev`)
4. Copy your public domain URL and paste it into your local [`.env.local`](file:///Users/dp/Developer/work/gitrepos/smp/.env.local) file:

```env
NEXT_PUBLIC_R2_PUBLIC_URL=https://pub-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx.r2.dev
```
*(No trailing slash `/` at the end)*

---

## 2. R2 Bucket Folder Structure (7 Niches × 5 Videos + Websites & Software)

Create a top-level folder named **`videos/`** in your bucket. Organize files into the following predictable subfolders:

```text
videos/
├── showreel/
│   └── smp_showreel.mp4
│
├── chefs/
│   ├── video-1.mp4
│   ├── video-2.mp4
│   ├── video-3.mp4
│   ├── video-4.mp4
│   └── video-5.mp4
│
├── docters/
│   ├── raw_vs_edited_comparision_video.mp4  (or video-1.mp4)
│   ├── weight_loose_25may.mp4               (or video-2.mp4)
│   ├── raw_vs_edited_comparision_video2.mp4 (or video-3.mp4)
│   ├── video-4.mp4
│   └── video-5.mp4
│
├── interior-designers/
│   ├── luxury-interior-penthouse-tour.mp4   (or video-1.mp4)
│   ├── material-detail-accents.mp4          (or video-2.mp4)
│   ├── video-3.mp4
│   ├── video-4.mp4
│   └── video-5.mp4
│
├── pg_rooms/
│   ├── coliving-pg-modern-amenities.mp4     (or video-1.mp4)
│   ├── video-2.mp4
│   ├── video-3.mp4
│   ├── video-4.mp4
│   └── video-5.mp4
│
├── cafes/
│   ├── artisanal-cafe-espresso-aesthetic.mp4 (or video-1.mp4)
│   ├── video-2.mp4
│   ├── video-3.mp4
│   ├── video-4.mp4
│   └── video-5.mp4
│
├── influencers/
│   ├── streetwear-fashion-movement.mp4       (or video-1.mp4)
│   ├── video-2.mp4
│   ├── video-3.mp4
│   ├── video-4.mp4
│   └── video-5.mp4
│
├── events/
│   ├── video-1.mp4
│   ├── video-2.mp4
│   ├── video-3.mp4
│   ├── video-4.mp4
│   └── video-5.mp4
│
├── websites/
│   ├── vanguard-fintech-demo.mp4
│   ├── aurora-automotive-configurator.mp4
│   └── kuro-headless-ecommerce.mp4
│
└── software/
    ├── hyperion-ai-node-studio.mp4
    ├── solis-energy-telemetry.mp4
    └── smp-internal-creative-pipeline.mp4
```

---

## 3. Video Mapping & Usage in Project

| Niche / Section | Path in R2 Bucket | Consumed By |
| :--- | :--- | :--- |
| **Showreel** | `videos/showreel/smp_showreel.mp4` | Homepage Cinema Player & Agency Highlights |
| **Chefs (5/5)** | `videos/chefs/video-1.mp4` to `video-5.mp4` | Story Highlights & Content Reels Tab |
| **Doctors (5/5)** | `videos/docters/raw_vs_edited_comparision_video.mp4`<br>`videos/docters/weight_loose_25may.mp4`<br>`videos/docters/raw_vs_edited_comparision_video2.mp4`<br>`videos/docters/video-4.mp4`<br>`videos/docters/video-5.mp4` | Story Highlights & Content Reels Tab |
| **Interior Designers (5/5)** | `videos/interior-designers/luxury-interior-penthouse-tour.mp4`<br>`videos/interior-designers/material-detail-accents.mp4`<br>`videos/interior-designers/video-3.mp4` to `video-5.mp4` | Story Highlights & Content Reels Tab |
| **PG Rooms (5/5)** | `videos/pg_rooms/coliving-pg-modern-amenities.mp4`<br>`videos/pg_rooms/video-2.mp4` to `video-5.mp4` | Story Highlights & Content Reels Tab |
| **Cafes (5/5)** | `videos/cafes/artisanal-cafe-espresso-aesthetic.mp4`<br>`videos/cafes/video-2.mp4` to `video-5.mp4` | Story Highlights & Content Reels Tab |
| **Influencers (5/5)** | `videos/influencers/streetwear-fashion-movement.mp4`<br>`videos/influencers/video-2.mp4` to `video-5.mp4` | Story Highlights & Content Reels Tab |
| **Events (5/5)** | `videos/events/video-1.mp4` to `video-5.mp4` | Story Highlights & Content Reels Tab |
| **Websites** | `videos/websites/vanguard-fintech-demo.mp4`<br>`videos/websites/aurora-automotive-configurator.mp4`<br>`videos/websites/kuro-headless-ecommerce.mp4` | Websites & Software Reel Tab |
| **Software** | `videos/software/hyperion-ai-node-studio.mp4`<br>`videos/software/solis-energy-telemetry.mp4`<br>`videos/software/smp-internal-creative-pipeline.mp4` | Websites & Software Reel Tab |

---

## 4. Video Format & Compression Recommendations

To ensure smooth mobile playback and fast seeking:
1. **Container**: `.mp4` (H.264 video codec + AAC audio codec).
2. **Aspect Ratios**:
   - **Reels / Highlights**: `9:16` vertical (e.g. `1080x1920` px).
   - **Showreel**: `16:9` or `21:9` widescreen (e.g. `1920x1080` or `2560x1080` px).
3. **Bitrate**: 3–6 Mbps for mobile 1080p reels is ideal for instant streaming.
4. **MOOV Atom (Fast Start)**: Ensure the MP4 `moov` atom is at the beginning of the file (standard in Handbrake / Premiere / DaVinci "Web Optimized" export).

---

## 5. Adding or Editing Videos in the Future

When you add new videos or want to change paths, simply edit the corresponding JSON file:
- **Story Highlights**: [`lib/data/storyHighlights.json`](file:///Users/dp/Developer/work/gitrepos/smp/lib/data/storyHighlights.json)
- **Content Reels**: [`lib/data/contentProjects.json`](file:///Users/dp/Developer/work/gitrepos/smp/lib/data/contentProjects.json)
- **Websites & Software**: [`lib/data/techProjects.json`](file:///Users/dp/Developer/work/gitrepos/smp/lib/data/techProjects.json)

The application automatically resolves relative paths using `NEXT_PUBLIC_R2_PUBLIC_URL`.

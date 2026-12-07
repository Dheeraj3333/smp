export interface Service {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  capabilities: string[];
  process: {
    step: string;
    description: string;
  }[];
  heroImage: string;
  tools: string[];
}

export const services: Service[] = [
  {
    id: "social-media",
    number: "01",
    title: "Social Media Management",
    shortDescription:
      "Culture-first, high-retention organic content engines and community architecture that turn passive scrollers into brand devotees.",
    fullDescription:
      "We do not post for the sake of an algorithm checklist. We build cohesive editorial voices, creative franchises, viral short-form film concepts, and high-engagement distribution systems tailored to Instagram, TikTok, LinkedIn, and YouTube.",
    deliverables: [
      "End-to-end channel strategy & creative calendar",
      "High-converting short-form video (Reels, TikTok, Shorts)",
      "Editorial carousel design & typography",
      "Community management & real-time trend hijacking",
      "Monthly qualitative & quantitative growth audits",
    ],
    capabilities: [
      "Creative Concepting",
      "Trend Forecasting",
      "Audience Persona Mapping",
      "Influencer Seeding & Creative Briefing",
      "Paid Performance Creative Optimization",
    ],
    process: [
      { step: "Audit", description: "Deep analysis of existing channel performance, competitors, and cultural whitespace." },
      { step: "Franchise Architecture", description: "Developing 3–5 recurring content franchises unique to your brand tone." },
      { step: "Production Sprint", description: "Batch filming and editing high-density vertical video assets." },
      { step: "Distribution & Growth", description: "Publishing at peak engagement windows with active comment curation." },
    ],
    heroImage: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1200&auto=format&fit=crop",
    tools: ["CapCut", "Figma", "Sprout Social", "Premiere Pro", "Motion"],
  },
  {
    id: "scriptwriting",
    number: "02",
    title: "Scriptwriting & Narrative",
    shortDescription:
      "Uncompromising narrative design, manifesto copy, and cinematic screenwriting that grabs attention in 0.8 seconds and never lets go.",
    fullDescription:
      "Every unforgettable film, ad, or brand launch begins with a sharp, rigorous script. Our writers craft screenplays, voiceover manifestos, dialogue, and direct-response video hooks that command emotional resonance.",
    deliverables: [
      "Commercial & brand film screenplays",
      "Narrative voiceover manifestos",
      "Direct-response performance ad hooks (10+ variations per concept)",
      "Founder documentary interview guides & story arcs",
      "Complete storyboard pacing scripts",
    ],
    capabilities: [
      "Story Architecture",
      "Voice & Tone Codification",
      "Direct-Response Psychology",
      "Humor & Satirical Copy",
      "Technical & B2B Storytelling",
    ],
    process: [
      { step: "Core Insight", description: "Isolating the singular tension or emotional truth behind the brand." },
      { step: "Treatment & Beat Sheet", description: "Drafting structural beats, visual cues, and tempo shifts." },
      { step: "Script Drafting", description: "Writing full dialogue, voiceover, sound design direction, and visual notes." },
      { step: "Table Read & Polish", description: "Iterating for cadence, timing, and spoken naturalism." },
    ],
    heroImage: "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1200&auto=format&fit=crop",
    tools: ["Final Draft", "Notion", "Highland 2", "Milanote"],
  },
  {
    id: "video-production",
    number: "03",
    title: "Video Production & Shoot",
    shortDescription:
      "Full-scale commercial production, on-location cinematography, directing, and world-class crew execution for projects of any scale.",
    fullDescription:
      "From high-octane automotive shoots to intimate founder portraits, we manage the complete physical production lifecycle: directors, DPs, lighting, gaffers, sound engineers, casting, and multi-camera cinema packages.",
    deliverables: [
      "Cinema-grade 4K/8K commercial shoots",
      "On-location lifestyle & product cinematography",
      "Multi-camera interview & documentary filming",
      "Precision studio lighting & gimbal/drone camera rigs",
      "Complete crew, equipment, and location logistics",
    ],
    capabilities: [
      "Directing & DP",
      "RED / ARRI / Sony FX9 Cine Packages",
      "Aerial Drone & FPV Cinematography",
      "Studio & Location Scouting",
      "Talent Casting & Styling",
    ],
    process: [
      { step: "Pre-Production", description: "Shot lists, tech scouts, casting, equipment staging, and permits." },
      { step: "Production Day(s)", description: "High-discipline shoot management with real-time client video village monitor." },
      { step: "Data Management", description: "Checksum verified double-backup storage on secure RAID drives." },
    ],
    heroImage: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop",
    tools: ["ARRI Alexa", "RED V-Raptor", "Sony FX6", "Cooke Anamorphic Lenses", "DJI Ronin 2"],
  },
  {
    id: "video-editing",
    number: "04",
    title: "Video Editing & Post Production",
    shortDescription:
      "Fast-paced editorial cuts, color grading, motion graphics, visual effects, and immersive sound design that elevate raw footage into art.",
    fullDescription:
      "The cut makes the film. Our post-production suite delivers kinetic pacing, precision sound sculpting, filmic color grading, title animations, 2D/3D motion graphics, and audio mastering that holds attention through the final frame.",
    deliverables: [
      "Kinetic commercial & brand film assembly",
      "Custom DaVinci Resolve color grading & print emulation LUTs",
      "Immersive stereo & binaural sound design & mixing",
      "2D/3D kinetic title design & visual effects",
      "Multi-aspect ratio deliverables (16:9, 9:16, 4:5, 1:1)",
    ],
    capabilities: [
      "Editorial Pacing",
      "Color Science & ACES Grading",
      "SFX & Foley Mastering",
      "Kinetic Typography",
      "Clean-up, Object Removal & VFX",
    ],
    process: [
      { step: "Assembly Cut", description: "Selecting the strongest takes and establishing raw narrative structure." },
      { step: "Fine Cut & Pacing", description: "Micro-trimming rhythm, reaction beats, and sound accents." },
      { step: "Color & Audio Master", description: "Applying rich film grades and master audio compression levels." },
    ],
    heroImage: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop",
    tools: ["DaVinci Resolve Studio", "Premiere Pro", "After Effects", "Ableton Live", "iZotope RX"],
  },
  {
    id: "web-development",
    number: "05",
    title: "Website Development",
    shortDescription:
      "Award-winning, high-performance web experiences built with Next.js, fluid animations, typography, and flawless responsiveness.",
    fullDescription:
      "We treat websites as interactive brand statements, not sterile templates. We engineer bespoke digital flagships, editorial portfolios, and conversion-optimized web platforms with sub-second page loads and memorable interaction physics.",
    deliverables: [
      "Bespoke Next.js App Router websites",
      "Lenis smooth scroll & custom motion physics",
      "Custom CMS integrations (Sanity, Strapi, Payload)",
      "Responsive design calibrated for mobile, tablet, and ultra-wide screens",
      "SEO, Core Web Vitals, and accessibility optimization",
    ],
    capabilities: [
      "Frontend Engineering",
      "Creative Motion Systems",
      "Component Design Systems",
      "Technical SEO Architecture",
      "Interactive 3D / Canvas Shaders",
    ],
    process: [
      { step: "Information Architecture", description: "Mapping page flows, conversion paths, and content hierarchy." },
      { step: "UI/UX & Motion Design", description: "Designing high-fidelity prototypes with interactive micro-animations." },
      { step: "Production Code", description: "Writing clean, type-safe React/Next.js code with zero hydration errors." },
      { step: "Performance & Launch", description: "Auditing Lighthouse scores, CDN edge routing, and analytics." },
    ],
    heroImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop",
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Lenis", "Vercel"],
  },
  {
    id: "software-development",
    number: "06",
    title: "Software Development",
    shortDescription:
      "Robust full-stack web applications, internal creative tools, API integrations, and scalable cloud systems built for growth.",
    fullDescription:
      "When off-the-shelf software falls short, we build custom digital infrastructure. From client portal dashboards and AI-assisted workflow pipelines to custom e-commerce engines, we deliver secure, maintainable software designed to scale.",
    deliverables: [
      "Custom SaaS & client portal web applications",
      "REST & GraphQL API architectures",
      "Database schema design & query optimization",
      "Authentication, role permissions & billing systems",
      "Automated CI/CD deployment pipelines & cloud infrastructure",
    ],
    capabilities: [
      "Full-Stack TypeScript",
      "PostgreSQL / Prisma / Drizzle",
      "Real-Time WebSockets & Event Streams",
      "AI / LLM API Integrations",
      "Cloud Infrastructure (AWS, Vercel, Supabase)",
    ],
    process: [
      { step: "Technical Specs", description: "Defining API contracts, entity-relationship diagrams, and security models." },
      { step: "Agile Development", description: "Bi-weekly demo sprints with automated unit and integration tests." },
      { step: "Deployment & Monitoring", description: "Staging environments, zero-downtime releases, and telemetry logging." },
    ],
    heroImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    tools: ["TypeScript", "Node.js", "PostgreSQL", "Prisma", "Docker", "Supabase", "Redis"],
  },
];

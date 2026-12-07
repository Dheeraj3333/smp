export interface ProjectResult {
  value: string;
  label: string;
  description?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  client: string;
  year: string;
  category: "Film & Video" | "Social & Content" | "Digital & Web" | "Strategy";
  services: string[];
  tagline: string;
  description: string;
  thumbnail: string;
  aspectRatio: "portrait" | "landscape" | "square" | "tall";
  featured: boolean;
  videoUrl?: string;
  challenge: string;
  approach: string;
  execution: {
    title: string;
    points: string[];
  }[];
  results: ProjectResult[];
  gallery: {
    url: string;
    caption: string;
    aspectRatio?: string;
  }[];
  nextProjectSlug?: string;
}

export const projects: Project[] = [
  {
    id: "1",
    slug: "aurora-automotive-cinematic-launch",
    title: "The Velocity of Silence",
    client: "Aurora Motors",
    year: "2025",
    category: "Film & Video",
    services: ["Video Production", "Scriptwriting", "Post Production", "Sound Design"],
    tagline: "A cinematic film capturing the raw tension between luxury and electric performance.",
    description:
      "Aurora Motors required a high-impact launch campaign for their flagship electric grand tourer. We produced a cinematic brand film that redefined electric automotive aesthetics through tactile sound design and high-contrast night cinematography.",
    thumbnail: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop",
    aspectRatio: "landscape",
    featured: true,
    challenge:
      "EV marketing was saturated with sterile tech clichés and laboratory blues. Aurora needed to evoke visceral visceral emotion, luxury craftsmanship, and unapologetic mechanical adrenaline without a combustion engine.",
    approach:
      "We centered the narrative around the silent surge of acceleration. We paired anamorphic 35mm optical texture with dynamic high-speed vehicle tracking and orchestral sub-bass sound sculpting.",
    execution: [
      {
        title: "Cinematography & Location",
        points: [
          "Shot on location across alpine switchbacks and brutalist architectural monoliths",
          "Custom stabilized pursuit vehicle rig capturing 8K RAW at high speeds",
          "Naturalistic low-light lighting setups emphasizing metallic body contours",
        ],
      },
      {
        title: "Post-Production & Sound Design",
        points: [
          "Bespoke analog synth score fused with modular frequency sweeps",
          "Custom film print emulation LUT crafted specifically for nighttime ivory reflections",
          "Precision sound design elevating every tactile leather and aero acoustic element",
        ],
      },
    ],
    results: [
      { value: "4.8M+", label: "Organic Global Views" },
      { value: "+210%", label: "Test Drive Reservations" },
      { value: "3.8x", label: "Brand Recall vs Benchmark" },
    ],
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1200&auto=format&fit=crop",
        caption: "Pursuit vehicle chase sequence across the alpine ridge",
        aspectRatio: "16/9",
      },
      {
        url: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=1200&auto=format&fit=crop",
        caption: "Macro studio detail of aerodynamic carbon fibre chassis",
        aspectRatio: "4/3",
      },
      {
        url: "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1200&auto=format&fit=crop",
        caption: "Director of Photography framing the dawn reveal sequence",
        aspectRatio: "16/9",
      },
    ],
    nextProjectSlug: "kuro-apparel-social-first-rebrand",
  },
  {
    id: "2",
    slug: "kuro-apparel-social-first-rebrand",
    title: "Monochrome Movement",
    client: "Kuro Studio",
    year: "2025",
    category: "Social & Content",
    services: ["Social Media Management", "Content Creation", "Video Editing", "Creative Strategy"],
    tagline: "Organic social-first storytelling that transformed an independent apparel label into a cult streetwear phenomenon.",
    description:
      "We engineered a complete social engine for Kuro Studio, combining weekly rapid-turnaround editorial Reels, TikTok culture drops, and behind-the-seams mini documentaries that boosted community retention by over 300%.",
    thumbnail: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop",
    aspectRatio: "tall",
    featured: true,
    challenge:
      "Kuro's physical collections were selling out, but their digital footprint was fragmented with low follower conversion and inconsistent visual identity across channels.",
    approach:
      "We treated their social channel not as an ad billboard, but as an editorial publication. High-grain vertical fashion edits, zero-fluff pattern cutter interviews, and curated audio drops built an authentic cultural hub.",
    execution: [
      {
        title: "Content Production System",
        points: [
          "Bi-weekly modular shoot days delivering 40+ customized vertical assets",
          "Direct-to-camera founder dispatch series focusing on fabric innovation",
          "Rapid-response TikTok community commentary and aesthetic stitches",
        ],
      },
      {
        title: "Growth & Community Architecture",
        points: [
          "Exclusive drop RSVP mechanics integrated directly into Instagram DMs",
          "Micro-influencer editorial seeding without transactional sponsored scripts",
        ],
      },
    ],
    results: [
      { value: "+340%", label: "Instagram Engagement" },
      { value: "1.2M", label: "New Verified Followers" },
      { value: "85%", label: "Drop Sell-Out Rate in <1 hr" },
    ],
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1000&auto=format&fit=crop",
        caption: "Editorial street portrait series in Tokyo",
        aspectRatio: "3/4",
      },
      {
        url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop",
        caption: "Behind the scenes at Kuro's textile workshop",
        aspectRatio: "4/5",
      },
    ],
    nextProjectSlug: "vanguard-fintech-digital-flagship",
  },
  {
    id: "3",
    slug: "vanguard-fintech-digital-flagship",
    title: "Kinetic Financial Intelligence",
    client: "Vanguard Pay",
    year: "2025",
    category: "Digital & Web",
    services: ["Website Development", "Software Development", "UX/UI Design", "Motion Design"],
    tagline: "A boundary-pushing web experience with real-time WebGL financial telemetry and zero-latency onboarding.",
    description:
      "We architected and built the next-generation digital flagship for Vanguard Pay, transforming complex cross-border liquidity tooling into a fluid, tactile web application built on Next.js.",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
    aspectRatio: "landscape",
    featured: true,
    challenge:
      "Enterprise fintech web experiences are traditionally dry, table-heavy, and clunky. Vanguard wanted to look and feel like a modern luxury product while providing millisecond data throughput.",
    approach:
      "We engineered a dark-mode, editorial typography system paired with hardware-accelerated interactive canvas shaders and instant keyboard-driven search navigation.",
    execution: [
      {
        title: "Frontend Architecture",
        points: [
          "Next.js App Router with sub-100ms first input delay and perfect Core Web Vitals",
          "Custom interactive WebGL liquidity node visualizer",
          "Accessible token-based design system with granular component test coverage",
        ],
      },
    ],
    results: [
      { value: "<0.8s", label: "Global Page Load Speed" },
      { value: "+148%", label: "Enterprise Demo Requests" },
      { value: "99.99%", label: "Uptime Reliability" },
    ],
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
        caption: "Telemetry dashboard and live liquidity routing",
        aspectRatio: "16/9",
      },
      {
        url: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop",
        caption: "Interactive component architecture and custom tokens",
        aspectRatio: "16/9",
      },
    ],
    nextProjectSlug: "solis-sustainable-energy-narrative",
  },
  {
    id: "4",
    slug: "solis-sustainable-energy-narrative",
    title: "Power from the Horizon",
    client: "Solis Infrastructure",
    year: "2024",
    category: "Strategy",
    services: ["Scriptwriting", "Brand Strategy", "Video Production", "Editorial Direction"],
    tagline: "Positioning clean energy infrastructure as humanity's most ambitious architectural achievement.",
    description:
      "Solis commissioned SMP to build an overarching brand positioning documentary and investor narrative for their multi-gigawatt offshore wind deployment.",
    thumbnail: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1600&auto=format&fit=crop",
    aspectRatio: "square",
    featured: true,
    challenge:
      "Green energy campaigns frequently suffer from emotional apathy and generic stock footage. Solis needed to inspire institutional capital and sovereign partners with uncompromising cinematic authority.",
    approach:
      "We wrote and directed a multi-chapter manifesto film entitled 'The Weight of Light', deploying marine helicopter cineflex footage, architect interviews, and precise infographic data overlays.",
    execution: [
      {
        title: "Narrative & Production",
        points: [
          "Six-week high-seas production schedule across North Sea offshore wind fields",
          "Voiceover script authored with award-winning architectural historians",
          "Comprehensive brand book and strategy deck distributed to 40+ global energy summits",
        ],
      },
    ],
    results: [
      { value: "$1.4B", label: "Capital Secured During Campaign" },
      { value: "14", label: "International Film & Design Accolades" },
      { value: "100%", label: "Stakeholder Alignment" },
    ],
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1200&auto=format&fit=crop",
        caption: "North Sea turbine field at golden hour",
        aspectRatio: "16/9",
      },
    ],
    nextProjectSlug: "nomad-coffee-roasters-campaign",
  },
  {
    id: "5",
    slug: "nomad-coffee-roasters-campaign",
    title: "Origins in the Mist",
    client: "Nomad Artisan Roasters",
    year: "2024",
    category: "Film & Video",
    services: ["Video Production", "Video Editing", "Content Creation"],
    tagline: "A high-sensory micro-documentary series tracing the altitude craft of single-origin coffee.",
    description:
      "Shot in high-altitude Ethiopian and Colombian cloud forests, this six-part documentary series highlighted the generational farmers and precise roasting science behind Nomad's award-winning reserve beans.",
    thumbnail: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1000&auto=format&fit=crop",
    aspectRatio: "tall",
    featured: false,
    challenge:
      "Specialty coffee consumers wanted transparency, but traditional brand stories felt clinical or exploitative. Nomad needed an intimate, sensory-first journey honoring the producer communities.",
    approach:
      "We captured macro 4K visuals of cherries, water processing, and crack temperatures, letting atmospheric natural sound take precedence over heavy music.",
    execution: [
      {
        title: "Field Cinematography",
        points: [
          "Handheld vintage lenses capturing organic morning light and mist",
          "High frame-rate macro photography of bean roasting thermodynamics",
        ],
      },
    ],
    results: [
      { value: "+280%", label: "Direct-to-Consumer Subscriptions" },
      { value: "94%", label: "Video Completion Rate" },
      { value: "3.2x", label: "Wholesale Partner Inquiries" },
    ],
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop",
        caption: "Cupping laboratory aroma evaluation",
        aspectRatio: "16/9",
      },
    ],
    nextProjectSlug: "hyperion-ai-interface-system",
  },
  {
    id: "6",
    slug: "hyperion-ai-interface-system",
    title: "The Architecture of Thought",
    client: "Hyperion Labs",
    year: "2025",
    category: "Digital & Web",
    services: ["Software Development", "Website Development", "UI/UX Design"],
    tagline: "An experimental visual programming environment and design system for generative agent orchestration.",
    description:
      "Hyperion Labs partnered with SMP to design and build their node-graph developer studio, bringing tactile physics and real-time multiplayer cursor collaboration to agentic AI workflows.",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop",
    aspectRatio: "landscape",
    featured: true,
    challenge:
      "Complex prompt graphs and multi-agent routing quickly become unwieldy in standard dashboards. Developers needed spatial clarity, instant execution feedback, and beautiful typography.",
    approach:
      "We developed an infinite canvas interface with custom GPU-accelerated bezier connectors, real-time token execution streaming, and dark/light editorial aesthetics.",
    execution: [
      {
        title: "Engineering & Interface",
        points: [
          "Custom WebSockets sync layer handling 60fps graph updates across teams",
          "Full keyboard shortcuts palette and command-bar fuzzy search",
          "Modular plugin architecture allowing third-party model integrations",
        ],
      },
    ],
    results: [
      { value: "25,000+", label: "Active Beta Developers" },
      { value: "4.9/5", label: "Product Satisfaction Score" },
      { value: "42ms", label: "Median Interface Latency" },
    ],
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop",
        caption: "Node connection physics and real-time execution inspect panel",
        aspectRatio: "16/9",
      },
    ],
    nextProjectSlug: "aurora-automotive-cinematic-launch",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

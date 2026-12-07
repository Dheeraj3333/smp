export interface MethodStep {
  number: string;
  name: string;
  title: string;
  description: string;
  details: string[];
  keyOutcome: string;
}

export const smpMethod: MethodStep[] = [
  {
    number: "01",
    name: "DISCOVER",
    title: "Uncovering the Unspoken Truth",
    description:
      "We dissect the brand, audience psychology, competitive blindspots, and cultural momentum. We reject assumptions and find what truly moves your market.",
    details: [
      "Deep stakeholder alignment & product immersion",
      "Competitive landscape & whitespace analysis",
      "Audience subculture research & listening",
    ],
    keyOutcome: "A clear, focused creative brief and insight thesis.",
  },
  {
    number: "02",
    name: "STRATEGIZE",
    title: "Architecting the Creative Trajectory",
    description:
      "We forge the strategic foundation, narrative universe, and multi-channel execution roadmap. Strategy is how we ensure every piece of content generates disproportionate return.",
    details: [
      "Narrative positioning & brand manifesto",
      "Channel distribution & media architecture",
      "Visual toneboards & production treatments",
    ],
    keyOutcome: "A bulletproof strategy and execution blueprint.",
  },
  {
    number: "03",
    name: "CREATE",
    title: "Relentless Craft & Execution",
    description:
      "Scripts, shoots, code, animations, sound design, and interfaces come to life. We obsess over the micro-details: the cut, the cadence, the color grade, the latency.",
    details: [
      "Cinematic shooting & on-location production",
      "Kinetic video editing, color grading & SFX",
      "Full-stack web engineering & interactive design",
    ],
    keyOutcome: "Production-ready master assets and software.",
  },
  {
    number: "04",
    name: "LAUNCH",
    title: "Igniting Real-World Momentum",
    description:
      "We coordinate synchronized rollouts across film, social feeds, digital flagships, and PR. We manage the release cadence so your brand hits with maximum cultural weight.",
    details: [
      "Multi-platform rollout orchestration",
      "High-converting paid/organic distribution",
      "Real-time technical launch monitoring & uptime",
    ],
    keyOutcome: "High-impact brand launch and market saturation.",
  },
  {
    number: "05",
    name: "OPTIMIZE",
    title: "Measure → Learn → Compound",
    description:
      "A campaign is never static. We analyze view retention, conversion funnels, and community sentiment to iterate, scale winning creatives, and accelerate growth.",
    details: [
      "Retention curve & watch-time auditing",
      "Performance creative iteration sprints",
      "Long-term brand equity compounding",
    ],
    keyOutcome: "Sustainable growth and compounding brand value.",
  },
];

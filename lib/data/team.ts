export interface TeamMember {
  name: string;
  role: string;
  discipline: string;
  image: string;
  bio: string;
}

export interface StudioValue {
  number: string;
  title: string;
  description: string;
}

export const studioValues: StudioValue[] = [
  {
    number: "01",
    title: "Relentless Taste",
    description:
      "We believe craft is not an afterthought; it is the ultimate competitive advantage. Every cut, frame, line of code, and kerning decision must exceed world-class standards.",
  },
  {
    number: "02",
    title: "Zero Fluff, High Signal",
    description:
      "We do not hide behind corporate buzzwords or 100-page slide decks. We think deeply, execute decisively, and ship work that creates measurable real-world velocity.",
  },
  {
    number: "03",
    title: "Convergence of Art & Tech",
    description:
      "Film without technology lacks modern reach; software without storytelling lacks emotional soul. We bridge both disciplines seamlessly under one roof.",
  },
  {
    number: "04",
    title: "Client As Partner",
    description:
      "We operate as an embedded extension of your core leadership team, obsessing over your brand's growth and cultural footprint as if it were our own.",
  },
];

export const studioTeam: TeamMember[] = [
  {
    name: "Devang Patel",
    role: "Founder & Creative Lead",
    discipline: "Direction / Strategy / Creative",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop",
    bio: "Obsessed with cinematic pacing, brand mythology, and high-impact digital narratives.",
  },
  {
    name: "Siddharth Mehta",
    role: "Head of Film & Cinematography",
    discipline: "Direction / Lighting / Camera",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
    bio: "Specializing in anamorphic optics, high-speed vehicle tracking, and low-light visual storytelling.",
  },
  {
    name: "Ananya Rao",
    role: "Head of Editorial & Post",
    discipline: "Editing / Color Science / Sound Design",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
    bio: "Sculpting rhythm and emotive soundscapes that make short-form and long-form cinema impossible to pause.",
  },
  {
    name: "Arjun Verma",
    role: "Lead Software & Creative Tech",
    discipline: "Next.js / WebGL / Full-Stack",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop",
    bio: "Architecting zero-latency web experiences, custom interactive canvas shaders, and scalable platforms.",
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  metric?: string;
  metricLabel?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "SMP doesn't just deliver creative assets; they build entire cultural universes. The cinematic launch film and web experience they built for our EV line drove our highest reservation quarter in company history.",
    author: "Julian Vance",
    role: "Chief Marketing Officer",
    company: "Aurora Motors",
    metric: "+210%",
    metricLabel: "Pre-Orders",
  },
  {
    id: "2",
    quote:
      "Their social engine completely flipped our brand perception. In three months, our organic video retention jumped to 85% and every drop started selling out within an hour. They understand pacing like no other agency.",
    author: "Elena Rostova",
    role: "Founder & Creative Director",
    company: "Kuro Studio",
    metric: "1.2M",
    metricLabel: "New Followers",
  },
  {
    id: "3",
    quote:
      "Finding an agency that masters both high-end film direction and rigorous Next.js full-stack software development is extraordinarily rare. SMP is the single most capable multidisciplinary team we've ever partnered with.",
    author: "Marcus Thorne",
    role: "VP of Product",
    company: "Vanguard Pay",
    metric: "<0.8s",
    metricLabel: "Global Speed",
  },
];

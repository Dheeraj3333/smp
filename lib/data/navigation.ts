export interface NavLinkItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export const mainNavLinks: NavLinkItem[] = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
];

export const footerNavLinks: NavLinkItem[] = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const socialLinks: NavLinkItem[] = [
  { label: "Instagram", href: "https://instagram.com", isExternal: true },
  { label: "LinkedIn", href: "https://linkedin.com", isExternal: true },
  { label: "YouTube", href: "https://youtube.com", isExternal: true },
  { label: "Twitter / X", href: "https://x.com", isExternal: true },
];

export const contactInfo = {
  email: "hello@smproduction.com",
  location: "Mumbai & Bangalore, India",
  tagline: "Strategy × Content × Film × Technology",
  copyright: "© 2026 SMP Production. All rights reserved.",
};

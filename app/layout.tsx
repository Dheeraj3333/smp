import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageLoader } from "@/components/loader";
import { CustomCursor } from "@/components/cursor";
import { SmoothScrollProvider } from "@/components/providers";
import { cn } from "@/lib/utils";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});



export const metadata: Metadata = {
  title: "SMP Production — Strategy, Content, Film & Technology",
  icons: {
    icon: "/images/favicon.png",
  },
  description:
    "SMP Production is a creative marketing agency combining strategy, social media, storytelling, video production and technology to build brands that move people.",
  keywords: [
    "creative marketing agency",
    "video production",
    "commercial cinematography",
    "social media management",
    "scriptwriting",
    "post production",
    "web development",
    "Next.js studio",
    "software development",
    "SMP Production",
  ],
  authors: [{ name: "SMP Production" }],
  creator: "SMP Production",
  metadataBase: new URL("https://smproduction.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://smproduction.com",
    title: "SMP Production — Strategy, Content, Film & Technology",
    description:
      "A creative marketing agency combining strategy, social media, storytelling, video production and technology to build brands that move people.",
    siteName: "SMP Production",
    images: [
      {
        url: "/images/smp_brand_logo.png",
        width: 1200,
        height: 630,
        alt: "SMP Production",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SMP Production — Strategy, Content, Film & Technology",
    description:
      "A creative marketing agency combining strategy, social media, storytelling, video production and technology to build brands that move people.",
    images: ["/images/smp_brand_logo.png"],
  },

};

export const viewport: Viewport = {
  themeColor: "#F3F1E8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cn("h-full antialiased", spaceGrotesk.variable, inter.variable)}
    >
      <body className="min-h-full flex flex-col bg-[#F3F1E8] text-[#0A0A0A] selection:bg-[#C8FF3D] selection:text-[#0A0A0A]">
        <SmoothScrollProvider>
          <PageLoader />
          <CustomCursor />
          <Navbar />
          <div className="flex-1 flex flex-col">{children}</div>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

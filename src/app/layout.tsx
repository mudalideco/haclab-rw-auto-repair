import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, DM_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/primitives/SmoothScrollProvider";
import { GrainOverlay } from "@/components/primitives/GrainOverlay";

const headingFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const accentFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-accent",
  display: "swap",
});

export const metadata: Metadata = {
  title: "R & W Auto Repair | Brampton's Trusted Auto Shop Since 1990",
  description:
    "Brampton's trusted family-owned auto repair shop since 1990. 4.8 ★ Google rating. Expert service for all makes and models. Call (905) 455-5179.",
  keywords: [
    "auto repair Brampton",
    "car mechanic Brampton",
    "brake repair",
    "oil change",
    "engine diagnostics",
    "R&W Auto Repair",
    "family owned garage",
  ],
  openGraph: {
    title: "R & W Auto Repair | Brampton's Trusted Mechanic Since 1990",
    description:
      "Family-owned auto repair in Brampton. 4.8★ rating. All makes and models serviced.",
    type: "website",
    locale: "en_CA",
    siteName: "R & W Auto Repair",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable} ${accentFont.variable}`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-body antialiased">
        <SmoothScrollProvider>
          <GrainOverlay opacity={0.03} />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

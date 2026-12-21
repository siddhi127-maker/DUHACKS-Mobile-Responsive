import type { Metadata, Viewport } from "next";
import { Big_Shoulders, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import "./responsive.css";

const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-display",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "DUHacks 6.0 — The Race for Innovation | GDG on Campus DDU",
  description:
    "DUHacks 6.0 is a flagship hackathon organized by GDG on Campus, DDU, bringing together developers, designers, and innovators to solve real-world challenges through technology. Inspired by Formula 1, the event celebrates speed, strategy, teamwork, and innovation. Beyond competition, DUHacks fosters collaboration, creativity, and meaningful technological advancement.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bigShoulders.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import MagneticCursor from "@/components/MagneticCursor";
import ProgressBeam from "@/components/ProgressBeam";
import NoiseOverlay from "@/components/NoiseOverlay";
import ThemeToggle from "@/components/ThemeToggle";
import BackgroundTheme from "@/components/BackgroundTheme";
import FloatingSideDecorations from "@/components/FloatingSideDecorations";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Adeep Mohamed P | AI & Data Science Developer",
  description: "B.Tech AI & Data Science student passionate about Artificial Intelligence, Data Analytics, Full Stack Development, and building innovative technology solutions.",
  metadataBase: new URL("https://adeep-mohamed-portfolio.example.com"),
  openGraph: {
    title: "Adeep Mohamed P | AI & Data Science Developer",
    description: "B.Tech AI & Data Science student passionate about Artificial Intelligence, Data Analytics, Full Stack Development, and building innovative technology solutions.",
    type: "website",
    locale: "en_US",
    siteName: "Adeep Mohamed Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adeep Mohamed P | AI & Data Science Developer",
    description: "B.Tech AI & Data Science student passionate about Artificial Intelligence, Data Analytics, Full Stack Development, and building innovative technology solutions.",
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased scroll-smooth dark`}
    >
      <body className="bg-bg-void text-text-primary selection:bg-accent-blue/30 selection:text-accent-cyan min-h-screen">
        <SmoothScrollProvider>
          <NoiseOverlay />
          <BackgroundTheme />
          <ThemeToggle />
          <MagneticCursor />
          <ProgressBeam />
          <FloatingSideDecorations />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

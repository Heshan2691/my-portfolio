import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Heshan Yatigammana — Software Engineer | AI, Cloud & DevOps Enthusiast",
  description:
    "Portfolio of Heshan Yatigammana — Software Engineer | AI, Cloud & DevOps Enthusiast building scalable digital systems, intelligent applications, and refined web experiences.",
  icons: {
    icon: "/Heshan.svg",
  },
  openGraph: {
    title: "Heshan Yatigammana — Software Engineer | AI, Cloud & DevOps Enthusiast",
    description:
      "Software Engineer | AI, Cloud & DevOps Enthusiast. Explore projects, experience, skills, and articles.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#05050a] text-[#f4f4f8] min-h-screen relative selection:bg-sky-400/25 selection:text-sky-100`}
      >
        {/* Subtle Ambient Futuristic Backdrop */}
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
        >
          <div className="absolute inset-0 bg-cyber-grid opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]" />
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[480px] rounded-full bg-sky-500/[0.07] blur-[120px]" />
          <div className="absolute top-[40%] -right-40 w-[520px] h-[520px] rounded-full bg-indigo-500/[0.06] blur-[130px]" />
          <div className="absolute bottom-0 -left-40 w-[520px] h-[520px] rounded-full bg-cyan-500/[0.05] blur-[130px]" />
        </div>

        <Navbar />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}

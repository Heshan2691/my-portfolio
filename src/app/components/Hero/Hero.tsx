"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Sparkles, ChevronDown } from "lucide-react";
import { FaGithub, FaLinkedin, FaMedium, FaEnvelope } from "react-icons/fa";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Heshan2691",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/heshan-yatigammana-a67208283/",
    icon: FaLinkedin,
  },
  {
    label: "Medium",
    href: "https://medium.com/@heshanmaduwantha2020",
    icon: FaMedium,
  },
  {
    label: "Email",
    href: "mailto:heshanmaduwantha2020@gmail.com",
    icon: FaEnvelope,
  },
];

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative min-h-screen flex items-center pt-28 pb-16 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Copy & Actions */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Status Pill */}
            <motion.div variants={item} className="mb-6">
              <span className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wide text-sky-300 bg-sky-500/10 border border-sky-400/25 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                Available for Software Engineering &amp; AI Roles
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={item}
              className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.06] text-white"
            >
              Heshan{" "}
              <span className="text-gradient-cyber">Yatigammana</span>
            </motion.h1>

            {/* Role */}
            <motion.div
              variants={item}
              className="mt-4 flex items-center gap-2 text-lg sm:text-xl font-medium text-zinc-300"
            >
              <Sparkles className="w-4 h-4 text-sky-400 shrink-0" />
              <span>Software Engineer | AI, Cloud &amp; DevOps Enthusiast</span>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              variants={item}
              className="mt-5 text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl"
            >
              I architect and build resilient full-stack applications,
              intelligent AI-powered workflows, and refined digital experiences
              that bridge engineering precision with human-centered design.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center gap-3.5 w-full sm:w-auto"
            >
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-medium text-slate-950 bg-gradient-to-r from-sky-300 via-sky-400 to-indigo-400 hover:brightness-110 shadow-[0_0_30px_-6px_rgba(56,189,248,0.65)] transition-all w-full sm:w-auto"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href="/cv/Heshan_Yatigammana.pdf"
                download
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-medium text-zinc-100 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-sky-400/35 backdrop-blur-md transition-all w-full sm:w-auto"
              >
                <Download className="w-4 h-4 text-sky-400" />
                Download CV
              </a>
            </motion.div>

            {/* Social Links & Quick Meta */}
            <motion.div
              variants={item}
              className="mt-10 pt-8 border-t border-white/[0.07] w-full flex flex-wrap items-center justify-between gap-6"
            >
              <div className="flex items-center gap-2.5" aria-label="Social Links">
                {socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={
                      href.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={label}
                    className="w-10 h-10 rounded-xl bg-white/[0.03] hover:bg-sky-500/15 border border-white/[0.08] hover:border-sky-400/40 flex items-center justify-center text-zinc-400 hover:text-sky-300 transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-4 font-mono text-xs text-zinc-500">
                <span>UoM IT &apos;27</span>
                <span className="w-1 h-1 rounded-full bg-zinc-700" />
                <span>Sri Lanka (UTC+5:30)</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive 3D Robot (blends directly into background) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 hidden md:block"
          >
            <div className="relative w-full h-[480px] lg:h-[540px] bg-transparent">
              <iframe
                src="https://my.spline.design/genkubgreetingrobot-3KeTfQO7TZbJPRpHjBz1fKHj/"
                frameBorder="0"
                width="100%"
                height="100%"
                style={{
                  border: "none",
                  background: "transparent",
                  colorScheme: "normal",
                }}
                allowFullScreen
                title="Interactive 3D Greeting Robot"
              />
            </div>
          </motion.div>
        </div>

        {/* Minimal Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="hidden sm:flex justify-center mt-14 lg:mt-16"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1.5 text-zinc-500 hover:text-sky-400 transition-colors"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
              Scroll
            </span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

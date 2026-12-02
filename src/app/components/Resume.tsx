"use client";

import React from "react";
import { motion } from "framer-motion";
import { Download, ExternalLink, FileText, CheckCircle2 } from "lucide-react";
import SectionHeader from "./SectionHeader";

const resumeHighlights = [
  "Software Engineering & Internship Experience",
  "Full-Stack, AI/ML & Cloud Technical Skills",
  "University of Moratuwa Academic Credentials",
  "Leadership, Volunteering & Open Source",
];

export default function Resume() {
  return (
    <section id="resume" className="relative py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="glass-panel rounded-3xl p-6 sm:p-10 lg:p-12 overflow-hidden relative">
          {/* Subtle top highlight */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-sky-400/50 to-transparent"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6">
              <SectionHeader
                index="08"
                eyebrow="Curriculum Vitae"
                title="Download my resume."
                subtitle="A concise snapshot of my engineering experience, technical stack, projects, and education."
              />

              <ul className="space-y-3 -mt-6 mb-8">
                {resumeHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-zinc-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="/cv/Heshan_Yatigammana.pdf"
                  download
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-medium text-slate-950 bg-gradient-to-r from-sky-300 via-sky-400 to-indigo-400 hover:brightness-110 shadow-[0_0_28px_-6px_rgba(56,189,248,0.6)] transition-all"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </a>

                <a
                  href="/cv/Heshan_Yatigammana.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-medium text-zinc-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-sky-400/35 transition-all"
                >
                  <FileText className="w-4 h-4 text-sky-400" />
                  Preview in Browser
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
                </a>
              </div>
            </div>

            {/* Right Interactive 3D Keyboard (blends directly into background) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 hidden md:block"
            >
              <div className="relative w-full h-[460px] bg-transparent overflow-visible">
                <iframe
                  src="https://my.spline.design/interactivekeyboardbyabhinand-rW8lkcpJAyu3XvtKYzwG2g8h/"
                  frameBorder="0"
                  width="100%"
                  height="100%"
                  title="Interactive 3D Keyboard"
                  style={{
                    border: "none",
                    background: "transparent",
                    colorScheme: "normal",
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

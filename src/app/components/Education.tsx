"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";
import SectionHeader from "./SectionHeader";

const educationData = [
  {
    degree: "BSc (Hons) in Information Technology",
    institution: "University of Moratuwa",
    year: "2023 — Present",
    highlight: true,
    description:
      "Focused on Software Engineering, Full-Stack Development, Cloud Computing, and AI/ML applications.",
  },
  {
    degree: "Diploma in English — Level 3",
    institution: "American College of Higher Education, Sri Lanka",
    year: "2022",
    description:
      "Awarded Merit level distinction in Level 3 English communication and academic writing.",
  },
  {
    degree: "G.C.E. Advanced Level Examination",
    institution: "Ranabima Royal College",
    year: "2017 — 2019",
    description:
      "Completed Advanced Level studies in the Physical Science stream (Combined Mathematics, Physics, Chemistry).",
  },
  {
    degree: "G.C.E. Ordinary Level Examination",
    institution: "Ranabima Royal College",
    year: "2011 — 2016",
    description: "Completed secondary education achieving 9 A passes.",
  },
];

export default function Education() {
  return (
    <section id="education" className="relative py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="05"
          eyebrow="Academic Foundation"
          title="Education & credentials."
          subtitle="Strong computer science, mathematics, and engineering fundamentals."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {educationData.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className={`glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden ${
                edu.highlight ? "border-sky-400/25" : ""
              }`}
            >
              {edu.highlight && (
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-400/70 to-transparent"
                />
              )}

              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-400">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300">
                    <Calendar className="w-3 h-3 text-sky-400" />
                    {edu.year}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-sky-300/90">
                  {edu.institution}
                </p>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                  {edu.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

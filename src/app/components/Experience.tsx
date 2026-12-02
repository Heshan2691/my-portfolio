"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import SectionHeader from "./SectionHeader";

interface ExperienceItem {
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  tech: string[];
}

// TODO: Replace these placeholders with your actual internship & recent work experience details
const experiences: ExperienceItem[] = [
  {
    role: "Software Engineering Intern",
    company: "Cambio Software",
    type: "Internship • Full-Time",
    period: "November 2025 — November 2026",
    location: "Colombo, Sri Lanka (Hybrid)",
    current: false,
    summary:
      "Worked with the Research & Development (R&D) team, contributing to the development, enhancement, and maintenance of enterprise software applications. Gained hands-on experience in production software engineering, API integrations, deployment workflows, and CI/CD processes.",
    highlights: [
      "Contributed to the development and enhancement of enterprise applications, including Release Reporter and DQI (quality metrics) systems.",
      "Worked on QMI, contributing to its development and delivery as a production-ready application.",
      "Investigated and resolved software bugs and technical issues across existing applications, improving functionality and reliability.",
      "Worked on API integrations, application improvements, and performance optimization.",
      "Gained practical experience with deployment processes, Jenkins pipelines, CI/CD workflows, and server-related troubleshooting.",
      "Collaborated with experienced engineers in the R&D team throughout software development, testing, debugging, and maintenance activities.",
    ],
    tech: [
      "Python",
      "React.js",
      "Next.js",
      "Fast API",
      "TypeScript",
      "JavaScript",
      "SQL",
      "REST APIs",
      "Git",
      "Jenkins",
      "CI/CD",
      "Docker",
      "Linux",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Lushware Org",
    type: "Project-Based • Client Projects",
    period: "December 2024 — January 2026",
    location: "Remote",
    current: true,
    summary:
      "Worked on developing custom web applications for multiple clients, transforming business requirements into functional, user-friendly digital solutions. Contributed to full-stack development, frontend implementation, backend APIs, database management, and client-specific feature development.",
    highlights: [
      "Developed Jobzzy, a job listing platform for the Maldives market, featuring job management, an administrative dashboard, and monetization through annual subscriptions and pay-per-advertisement models.",
      "Designed and developed Matrimantra, a client-focused web application tailored to its specific business requirements.",
      "Developed Islekey, delivering a custom website based on client requirements and business needs.",
      "Built responsive user interfaces and integrated frontend components with backend services and database operations.",
      "Implemented REST APIs, application logic, and database functionalities to support business-specific workflows.",
      "Worked across multiple client projects, adapting to different requirements and delivering practical software solutions.",
    ],
    tech: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "REST APIs",
      "Git",
      "Full-Stack Development",
    ],
  },
  {
    role: "Web Developer & Technical Contributor",
    company: "IEEE Student Branch — University of Moratuwa",
    type: "Community & Event Engineering",
    period: "Feb 2025 — Present",
    location: "Moratuwa, Sri Lanka",
    summary:
      "Collaborated with cross-functional student engineering teams to design, build, and launch official web platforms for major national university tech competitions.",
    highlights: [
      "Engineered interactive 3D and motion-driven web experiences for Innovate with Ballerina 2025 (with WSO2) and MoraForesight 3.0.",
      "Implemented responsive, accessible layouts using React, Next.js, Tailwind CSS, GSAP, Three.js, and Framer Motion.",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Three.js",
      "GSAP",
      "Tailwind CSS",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          index="02"
          eyebrow="Experience"
          title="Where I've built & contributed."
          subtitle="Industry experience, production engineering, and collaborative technical leadership."
        />

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Glowing Spine */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-sky-400/60 via-indigo-400/30 to-transparent"
          />

          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <motion.article
                key={`${exp.company}-${idx}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative sm:pl-16"
              >
                {/* Timeline Node */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex absolute left-6 -translate-x-1/2 top-7 w-4 h-4 rounded-full items-center justify-center bg-[#05050a] border border-sky-400/60 shadow-[0_0_16px_rgba(56,189,248,0.5)]"
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      exp.current ? "bg-sky-400 animate-pulse" : "bg-indigo-400"
                    }`}
                  />
                </div>

                {/* Experience Card */}
                <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-400/30">
                            Latest
                          </span>
                        )}
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-300">
                        <span className="inline-flex items-center gap-1.5 font-medium text-sky-300">
                          <Briefcase className="w-3.5 h-3.5" />
                          {exp.company}
                        </span>
                        <span className="text-zinc-500">•</span>
                        <span className="text-zinc-400">{exp.type}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap md:flex-col md:items-end gap-x-4 gap-y-1 font-mono text-xs text-zinc-400 shrink-0">
                      <span className="inline-flex items-center gap-1.5 text-zinc-300">
                        <Calendar className="w-3.5 h-3.5 text-sky-400" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-zinc-500">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {exp.summary}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-5 space-y-2.5">
                    {exp.highlights.map((point, pIdx) => (
                      <li
                        key={pIdx}
                        className="flex items-start gap-2.5 text-sm text-zinc-400 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-sky-400/80 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack Tags */}
                  <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-xs px-2.5 py-1 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.07]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, MapPin, ArrowUpRight, Calendar } from "lucide-react";
import SectionHeader from "./SectionHeader";

interface VolunteeringExperience {
  role: string;
  event: string;
  date: string;
  skills: string[];
  description: string;
}

interface VolunteeringOrg {
  name: string;
  logo: string;
  location: string;
  experiences: VolunteeringExperience[];
}

const volunteeringOrgs: VolunteeringOrg[] = [
  {
    name: "IEEE Student Branch — University of Moratuwa",
    logo: "/IEEESBUOM.webp",
    location: "Moratuwa, Sri Lanka",
    experiences: [
      {
        role: "Organizing Committee Member — Web Design Committee",
        event: "Innovate with Ballerina 2025",
        date: "May 2025 — Present",
        skills: ["React.js", "TypeScript", "Web Design", "Teamwork"],
        description:
          "Contributed to the design and development of event websites, collaborating with a cross-functional team to deliver innovative solutions.",
      },
      {
        role: "Organizing Committee Member — Logistics Committee",
        event: "FINNC 25",
        date: "Mar 2025 — Jul 2025",
        skills: ["Event Logistics", "Coordination", "Problem Solving"],
        description:
          "Managed logistics and coordinated event activities, ensuring smooth execution and participant satisfaction.",
      },
      {
        role: "Organizing Committee Member — Web Design Committee",
        event: "Mora Foresight 3.0",
        date: "Feb 2025 — Aug 2025",
        skills: ["Web Design", "Project Management"],
        description:
          "Contributed to the web design team for a major university initiative, focusing on user experience and accessibility.",
      },
    ],
  },
  {
    name: "Rotaract Club of University of Moratuwa",
    logo: "/Rotaract.jpeg",
    location: "Moratuwa, Sri Lanka",
    experiences: [
      {
        role: "Event Co-Chair",
        event: "Urbanscape",
        date: "Aug 2023 — Apr 2024",
        skills: ["Leadership", "Event Planning"],
        description:
          "Co-led a large-scale event, overseeing planning, execution, and team coordination.",
      },
      {
        role: "Organizing Committee Member",
        event: "Monster Mash 2.0",
        date: "Aug 2023 — Oct 2023",
        skills: ["Teamwork", "Creativity"],
        description:
          "Supported event organization and contributed creative ideas for engagement activities.",
      },
      {
        role: "Organizing Committee Member",
        event: "Inter School Peace Day Debate Competition",
        date: "Sep 2023 — Oct 2023",
        skills: ["Coordination", "Communication"],
        description:
          "Helped organize and facilitate an inter-school debate competition promoting peace and dialogue.",
      },
    ],
  },
  {
    name: "IoT & Embedded Systems Research Labs — UoM",
    logo: "/IESlab.jpeg",
    location: "Moratuwa, Sri Lanka",
    experiences: [
      {
        role: "Firmware Team Member",
        event: "IoT & Embedded Systems Research Labs",
        date: "Mar 2025 — Present",
        skills: ["Embedded Systems", "IoT", "Firmware Development", "Teamwork"],
        description:
          "Collaborated on firmware development for IoT devices, contributing to research and innovation in embedded systems.",
      },
    ],
  },
  {
    name: "Open-Source Contributor",
    logo: "/hacktoberfest.png",
    location: "Remote",
    experiences: [
      {
        role: "Open-Source Contributor",
        event: "Hacktoberfest 2024",
        date: "Oct 2024",
        skills: ["Open Source", "Git", "Collaboration"],
        description:
          "Contributed to global open-source repositories during Hacktoberfest, improving codebases and collaborating with developers worldwide.",
      },
    ],
  },
];

export default function Volunteering() {
  const [selectedOrg, setSelectedOrg] = useState<VolunteeringOrg | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedOrg(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="volunteering" className="relative py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="06"
          eyebrow="Community & Leadership"
          title="Volunteering & open source."
          subtitle="Collaborating with technical communities, research labs, and student engineering initiatives."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {volunteeringOrgs.map((org, idx) => (
            <motion.button
              type="button"
              key={org.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              onClick={() => setSelectedOrg(org)}
              className="group text-left glass-panel glass-panel-hover rounded-3xl p-6 flex items-center gap-5 w-full"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/[0.06] border border-white/10 group-hover:border-sky-400/35 flex items-center justify-center shrink-0 overflow-hidden p-2">
                <Image
                  src={org.logo}
                  alt={`${org.name} logo`}
                  width={52}
                  height={52}
                  className="object-contain rounded-lg"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-sky-300 transition-colors leading-snug">
                    {org.name}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-sky-400 shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-zinc-500" />
                    {org.location}
                  </span>
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-300 border border-sky-400/20">
                    {org.experiences.length}{" "}
                    {org.experiences.length === 1 ? "Role" : "Roles"}
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Organization Details Modal */}
        <AnimatePresence>
          {selectedOrg && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrg(null)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 12 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-xl max-h-[82vh] overflow-y-auto hide-scrollbar rounded-3xl bg-[#0b0d14] border border-white/15 shadow-2xl p-6 sm:p-8"
              >
                <button
                  onClick={() => setSelectedOrg(null)}
                  aria-label="Close modal"
                  className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-4 pr-10 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center p-2 shrink-0">
                    <Image
                      src={selectedOrg.logo}
                      alt={`${selectedOrg.name} logo`}
                      width={44}
                      height={44}
                      className="object-contain rounded-lg"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-white">
                      {selectedOrg.name}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-sky-400" />
                      {selectedOrg.location}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {selectedOrg.experiences.map((exp, i) => (
                    <div
                      key={i}
                      className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <span className="font-semibold text-sm sm:text-base text-white">
                          {exp.role}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-sky-300 bg-sky-500/10 border border-sky-400/20 px-2.5 py-0.5 rounded-full">
                          <Calendar className="w-3 h-3" />
                          {exp.date}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-indigo-300 mb-2">
                        {exp.event}
                      </p>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        {exp.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.07] text-zinc-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

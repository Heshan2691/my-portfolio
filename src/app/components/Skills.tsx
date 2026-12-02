"use client";

import React, { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaJava,
  FaPython,
  FaDatabase,
  FaJsSquare,
  FaFire,
  FaFigma,
  FaDocker,
  FaAws,
  FaLinux,
  FaJenkins,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiMongodb,
  SiTypescript,
  SiTailwindcss,
  SiMysql,
  SiDotnet,
  SiC,
  SiFlutter,
  SiPostman,
  SiExpress,
  SiFastapi,
  SiPostgresql,
  SiNginx,
  SiGo,
} from "react-icons/si";
import SectionHeader from "./SectionHeader";

type Category =
  | "All"
  | "Frontend"
  | "Backend & Data"
  | "Mobile & Languages"
  | "DevOps & Tools";

interface Skill {
  name: string;
  category: Exclude<Category, "All">;
  glow: string; // rgba RGB triplet e.g. "56, 189, 248"
  icon: React.ReactNode;
}

const categories: Category[] = [
  "All",
  "Frontend",
  "Backend & Data",
  "Mobile & Languages",
  "DevOps & Tools",
];

const skills: Skill[] = [
  {
    name: "Java",
    category: "Mobile & Languages",
    glow: "251, 146, 60",
    icon: <FaJava className="text-orange-400" />,
  },
  {
    name: "Python",
    category: "Backend & Data",
    glow: "250, 204, 21",
    icon: <FaPython className="text-yellow-300" />,
  },
  {
    name: "Go",
    category: "Backend & Data",
    glow: "0, 173, 216",
    icon: <SiGo className="text-cyan-400 text-3xl" />,
  },
  {
    name: "FastAPI",
    category: "Backend & Data",
    glow: "20, 184, 166",
    icon: <SiFastapi className="text-teal-400" />,
  },
  {
    name: "PostgreSQL",
    category: "Backend & Data",
    glow: "96, 165, 250",
    icon: <SiPostgresql className="text-sky-400" />,
  },
  {
    name: "Docker",
    category: "DevOps & Tools",
    glow: "56, 189, 248",
    icon: <FaDocker className="text-sky-400" />,
  },
  {
    name: "AWS",
    category: "DevOps & Tools",
    glow: "251, 146, 60",
    icon: <FaAws className="text-amber-400" />,
  },
  {
    name: "Jenkins",
    category: "DevOps & Tools",
    glow: "248, 113, 113",
    icon: <FaJenkins className="text-rose-400" />,
  },
  {
    name: "Linux",
    category: "DevOps & Tools",
    glow: "250, 204, 21",
    icon: <FaLinux className="text-yellow-200" />,
  },
  {
    name: "Nginx",
    category: "DevOps & Tools",
    glow: "52, 211, 153",
    icon: <SiNginx className="text-emerald-400" />,
  },
  {
    name: "Next.js",
    category: "Frontend",
    glow: "226, 232, 240",
    icon: <SiNextdotjs className="text-white" />,
  },
  {
    name: "React",
    category: "Frontend",
    glow: "56, 189, 248",
    icon: <FaReact className="text-sky-400" />,
  },
  {
    name: "TypeScript",
    category: "Frontend",
    glow: "59, 130, 246",
    icon: <SiTypescript className="text-blue-400" />,
  },
  {
    name: "JavaScript",
    category: "Frontend",
    glow: "251, 191, 36",
    icon: <FaJsSquare className="text-amber-300" />,
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    glow: "34, 211, 238",
    icon: <SiTailwindcss className="text-cyan-400" />,
  },
  {
    name: "Node.js",
    category: "Backend & Data",
    glow: "52, 211, 153",
    icon: <FaNodeJs className="text-emerald-400" />,
  },
  {
    name: "Express.js",
    category: "Backend & Data",
    glow: "212, 212, 216",
    icon: <SiExpress className="text-zinc-200" />,
  },
  {
    name: "C# / .NET",
    category: "Backend & Data",
    glow: "129, 140, 248",
    icon: <SiDotnet className="text-indigo-400" />,
  },
  {
    name: "MongoDB",
    category: "Backend & Data",
    glow: "16, 185, 129",
    icon: <SiMongodb className="text-emerald-500" />,
  },
  {
    name: "MySQL",
    category: "Backend & Data",
    glow: "14, 165, 233",
    icon: <SiMysql className="text-sky-500" />,
  },
  {
    name: "SQL Server",
    category: "Backend & Data",
    glow: "96, 165, 250",
    icon: <FaDatabase className="text-blue-400" />,
  },
  {
    name: "Firebase",
    category: "Backend & Data",
    glow: "245, 158, 11",
    icon: <FaFire className="text-amber-400" />,
  },
  {
    name: "Flutter",
    category: "Mobile & Languages",
    glow: "56, 189, 248",
    icon: <SiFlutter className="text-sky-400" />,
  },
  {
    name: "C",
    category: "Mobile & Languages",
    glow: "148, 163, 184",
    icon: <SiC className="text-zinc-300" />,
  },
  {
    name: "Figma",
    category: "DevOps & Tools",
    glow: "244, 114, 182",
    icon: <FaFigma className="text-pink-400" />,
  },
  {
    name: "Postman",
    category: "DevOps & Tools",
    glow: "251, 146, 60",
    icon: <SiPostman className="text-orange-400" />,
  },
];

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 20 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 20 });

  const spotlightBg = useMotionTemplate`radial-gradient(180px circle at ${mouseX}px ${mouseY}px, rgba(${skill.glow}, 0.22), transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    const normX = (x / rect.width - 0.5) * 2;
    const normY = (y / rect.height - 0.5) * 2;
    rotateXRaw.set(-normY * 9);
    rotateYRaw.set(normX * 9);
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 18, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.025, 0.25) }}
      whileHover={{ y: -6 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 700,
        transformStyle: "preserve-3d",
      }}
      className="group relative glass-panel rounded-2xl p-4 flex flex-col items-center justify-center gap-3 text-center overflow-hidden cursor-default border border-white/[0.08] hover:border-white/20 transition-colors duration-300"
    >
      {/* Cursor-tracking colored spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: spotlightBg }}
      />

      {/* Top accent light beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 right-1/4 h-[1.5px] opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:left-3 group-hover:right-3"
        style={{
          background: `linear-gradient(90deg, transparent, rgba(${skill.glow}, 0.9), transparent)`,
        }}
      />

      {/* Diagonal holographic sheen on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-[260%] transition-all duration-700 ease-out"
      />

      {/* Icon with ambient colored aura */}
      <div className="relative z-10 mt-0.5">
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-xl blur-md opacity-0 group-hover:opacity-75 transition-opacity duration-300"
          style={{ background: `rgba(${skill.glow}, 0.35)` }}
        />
        <div className="relative w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.09] group-hover:border-white/25 flex items-center justify-center text-2xl transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3">
          {skill.icon}
        </div>
      </div>

      {/* Label */}
      <div className="relative z-10">
        <p className="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">
          {skill.name}
        </p>
        <p className="font-mono text-[10px] text-zinc-500 group-hover:text-zinc-400 mt-0.5 transition-colors">
          {skill.category}
        </p>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="relative py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="03"
          eyebrow="Tech Stack"
          title="Tools & technologies I build with."
          subtitle="A pragmatic toolkit spanning frontend interfaces, backend systems, databases, mobile apps, and design."
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                  isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-sky-500/15 border border-sky-400/35 shadow-[0_0_20px_-6px_rgba(56,189,248,0.5)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => (
              <SkillCard key={skill.name} skill={skill} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

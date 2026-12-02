"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import SectionHeader from "./SectionHeader";

type ProjectCategory =
  | "All"
  | "Full-Stack"
  | "AI & Full-Stack"
  | "AI & ML"
  | "AI & Cloud"
  | "Web & 3D"
  | "IoT";

interface Project {
  title: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  tech: string[];
  github: string;
  demo?: string;
  images: string[];
  accentRgb: string;
  featured?: boolean;
}

const categories: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "AI & Full-Stack",
  "AI & ML",
  "AI & Cloud",
  "Web & 3D",
  "IoT",
];

const projects: Project[] = [
  {
    title: "V-App",
    category: "Full-Stack",
    featured: true,
    accentRgb: "56, 189, 248",
    description:
      "Mobile and web platform for vehicle maintenance enabling appointment booking, service history tracking, cloud document storage, real-time notifications, OTP/social login, PDF report generation, and role-based admin control.",
    tech: [
      "ASP.NET",
      "Next.js",
      "Flutter",
      "Tailwind CSS",
      "SQL Server",
      "Azure Blob Storage",
      "Firebase",
    ],
    github: "https://github.com/NeonCoders-UoM",
    images: [
      "/projects/vapp1.jpeg",
      "/projects/vapp2.jpeg",
      "/projects/vapp3.jpeg",
      "/projects/vapp4.jpeg",
    ],
  },
  {
    title: "TripSuthra",
    category: "AI & ML",
    featured: true,
    accentRgb: "129, 140, 248",
    description:
      "Smart Sri Lanka travel planning platform simplifying visa workflows with personalized recommendations, an admin dashboard for visa management, a Gemini-powered AI chatbot, and an interactive data-rich trip map.",
    tech: [
      "React",
      "Express.js",
      "Node.js",
      "SQL",
      "TF-IDF",
      "Random Forest",
      "Gemini API",
      "Tailwind CSS",
    ],
    github: "https://github.com/ashiduDissanayake/TripSuthra",
    images: ["/projects/project1.png", "/projects/project2.png"],
  },
  {
    title: "Multi-Agent E-Commerce RAG Platform",
    category: "AI & Full-Stack",
    featured: true,
    accentRgb: "16, 185, 129",
    description:
      "AI-powered e-commerce assistant combining multi-agent orchestration and Retrieval-Augmented Generation (RAG) to deliver intelligent product discovery and shopping assistance. Uses specialized AI agents to understand customer queries, retrieve relevant product information from a knowledge base, and generate context-aware responses grounded in product data.",
    tech: [
      "Python",
      "LangGraph",
      "RAG",
      "LLMs",
      "Vector Database",
      "Embeddings",
      "Semantic Search",
      "Multi-Agent Systems",
    ],
    github: "https://github.com/Heshan2691/multi_agent_e_commerce_rag.git",
    images: ["/projects/chatbot1.png", "/projects/chatbot2.png"],
  },
  {
    title: "SchemaSync",
    category: "Full-Stack",
    featured: true,
    accentRgb: "14, 165, 233",
    description:
      "Local-first CRDT collaborative schema designer (Next.js, React Flow, Yjs, IndexedDB) with unit-tested PostgreSQL DDL & TypeScript generators, powered by a distributed Go binary WebSocket server with Redis Pub/Sub horizontal scaling, async BYTEA persistence, Prometheus metrics, and a verified 204,272 msg/sec (0 errors) load benchmark.",
    tech: [
      "Next.js",
      "TypeScript",
      "Go",
      "Yjs (CRDT)",
      "React Flow",
      "PostgreSQL",
      "Redis Pub/Sub",
      "WebSockets",
      "IndexedDB",
      "Docker",
      "Prometheus",
      "Vitest",
      "GitHub Actions",
    ],
    github: "https://github.com/Heshan2691/schema-sync.git",
    images: ["/projects/schemasync1.png", "/projects/schemasync2.png"],
  },
  {
    title: "Matrimantra",
    category: "Full-Stack",
    accentRgb: "251, 191, 36",
    description:
      "Full-stack matrimony platform featuring multi-criteria profile filtering, horoscope compatibility matching, subscription tiers, interest requests, and a dedicated admin dashboard.",
    tech: ["React Vite", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/LushWare-Org/Matrimony",
    images: ["/projects/matrimantra1.png", "/projects/matrimantra2.png"],
  },
  {
    title: "Jobszzy",
    category: "Full-Stack",
    accentRgb: "244, 114, 182",
    description:
      "Smart job portal connecting job seekers with relevant openings while giving employers streamlined applicant discovery and hiring workflows.",
    tech: ["React Vite", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/LushWare-Org/Jobszzy",
    images: [
      "/projects/jobszzy1.png",
      "/projects/jobszzy2.png",
      "/projects/jobszzy3.png",
    ],
  },
  {
    title: "Innovate with Ballerina 2025",
    category: "Web & 3D",
    featured: true,
    accentRgb: "34, 211, 238",
    description:
      "Official web platform for Innovate with Ballerina 2025 — a national software competition organized by the University of Moratuwa and WSO2, featuring interactive 3D visuals and smooth scroll choreography.",
    tech: ["React Vite", "Tailwind CSS", "Three.js", "GSAP", "Framer Motion"],
    github: "https://github.com/IEEESB-UOM/Innovate-with-Ballerina-New",
    demo: "https://innovatewithballerina.com/",
    images: ["/projects/ballerina1.png", "/projects/ballerina2.png"],
  },
  {
    title: "MoraForesight 3.0",
    category: "Web & 3D",
    accentRgb: "168, 85, 247",
    description:
      "Official event website for MoraForesight 3.0 organized by the IEEE Student Branch of University of Moratuwa, crafted with responsive typography and fluid micro-interactions.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Framer Motion"],
    github: "https://github.com/IEEESB-UOM/Moraforesight3.0",
    demo: "https://moraforesight.lk/",
    images: [
      "/projects/foresight1.png",
      "/projects/foresight2.png",
      "/projects/foresight3.png",
    ],
  },
  {
    title: "FoodLens",
    category: "AI & ML",
    accentRgb: "52, 211, 153",
    description:
      "Health & nutrition web app for tracking meals, activity, and mood with a real-time metrics dashboard and AI-assisted meal planning and diet recommendations.",
    tech: [
      "Next.js",
      "Node.js",
      "MongoDB",
      "Tailwind CSS",
      "Spoonacular API",
      "News API",
    ],
    github: "https://github.com/Heshan2691/Innovexa",
    images: [
      "/projects/foodlens1.jpeg",
      "/projects/foodlens2.png",
      "/projects/foodlens3.png",
    ],
  },
  {
    title: "AI Customer Support Chatbot",
    category: "AI & Cloud",
    featured: true,
    accentRgb: "168, 85, 247",
    description:
      "AI-powered customer support chatbot developed using Amazon Bedrock and Nova Pro to handle customer inquiries and retrieve customer and order information. Integrated Bedrock Flows for workflow orchestration, AWS Lambda for serverless backend operations, and Amazon DynamoDB for customer and order data management.",
    tech: [
      "Amazon Bedrock",
      "Amazon Nova Pro",
      "Bedrock Flows",
      "AWS Lambda",
      "Amazon DynamoDB",
      "Python",
      "Prompt Engineering",
    ],
    github: "https://github.com/Heshan2691/customer-support-ai-agent.git",
    images: [
      "/projects/customer-support-chatbot1.png",
      "/projects/customer-support-chatbot2.png",
      "/projects/customer-support-chatbot3.png",
      "/projects/customer-support-chatbot4.png",
    ],
  },
  {
    title: "Baby Driver",
    category: "IoT",
    accentRgb: "56, 189, 248",
    description:
      "Interactive educational game for young learners combining an ESP32/RFID remote-controlled car, a smartphone controller app, and a real-time web dashboard for gameplay feedback.",
    tech: ["ESP32", "RFID", "Arduino", "React", "Node.js", "MIT App Inventor"],
    github: "https://github.com/Heshan2691/BabyDriver",
    images: [
      "/projects/babydriver1.jpeg",
      "/projects/babydriver2.jpeg",
      "/projects/babydriver3.jpeg",
      "/projects/babydriver4.jpeg",
      "/projects/babydriver5.jpeg",
    ],
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLElement>(null);
  const [imgIndex, setImgIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Smooth spring-driven 3D tilt & spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 200, damping: 22 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 200, damping: 22 });

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(${project.accentRgb}, 0.16), transparent 70%)`;

  useEffect(() => {
    if (project.images.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setImgIndex((prev) => (prev + 1) % project.images.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [project.images.length, isPaused]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    const normX = (x / rect.width - 0.5) * 2;
    const normY = (y / rect.height - 0.5) * 2;
    rotateXRaw.set(-normY * 4.5);
    rotateYRaw.set(normX * 4.5);
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex(
      (prev) => (prev - 1 + project.images.length) % project.images.length,
    );
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((prev) => (prev + 1) % project.images.length);
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.25) }}
      whileHover={{ y: -6 }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
      }}
      className="group relative glass-panel rounded-3xl overflow-hidden flex flex-col border border-white/[0.08] hover:border-white/20 transition-shadow duration-300 hover:shadow-[0_24px_60px_-20px_rgba(56,189,248,0.22)]"
    >
      {/* Cursor-tracking spotlight across the entire card */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: spotlightBg }}
      />

      {/* Glowing top accent edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 right-1/4 h-[1.5px] z-30 opacity-0 group-hover:opacity-100 group-hover:left-6 group-hover:right-6 transition-all duration-500"
        style={{
          background: `linear-gradient(90deg, transparent, rgba(${project.accentRgb}, 0.95), transparent)`,
        }}
      />

      {/* Diagonal holographic sheen sweep on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-full top-0 z-20 block h-full w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-[320%] transition-all duration-1000 ease-out"
      />

      {/* Image Gallery with smooth crossfade */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950">
        <AnimatePresence mode="wait">
          <motion.div
            key={project.images[imgIndex]}
            initial={{ opacity: 0.25, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={project.images[imgIndex]}
              alt={`${project.title} preview ${imgIndex + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle gradient vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d14] via-transparent to-black/30 pointer-events-none z-10" />

        {/* Category & Live Badges */}
        <div className="absolute top-3.5 left-3.5 flex items-center gap-2 z-20">
          <span className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 text-sky-300">
            {project.category}
          </span>
          {project.demo && (
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-lg bg-emerald-500/15 backdrop-blur-md border border-emerald-400/35 text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live
            </span>
          )}
        </div>

        {/* Slide counter */}
        {project.images.length > 1 && (
          <span className="absolute top-3.5 right-3.5 z-20 font-mono text-[10px] px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md border border-white/10 text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity">
            {imgIndex + 1} / {project.images.length}
          </span>
        )}

        {/* Carousel Controls */}
        {project.images.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/65 hover:bg-black/90 border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200 z-20"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/65 hover:bg-black/90 border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-200 z-20"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
              {project.images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setImgIndex(i)}
                  aria-label={`View slide ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    imgIndex === i
                      ? "w-6 bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]"
                      : "w-1.5 bg-white/35 hover:bg-white/65"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-xl font-semibold text-white tracking-tight group-hover:text-sky-300 transition-colors">
              {project.title}
            </h3>
            <span className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/[0.07] group-hover:border-sky-400/35 group-hover:bg-sky-500/10 flex items-center justify-center text-zinc-500 group-hover:text-sky-300 transition-all shrink-0">
              <Code2 className="w-4 h-4" />
            </span>
          </div>

          <p className="mt-3 text-sm text-zinc-400 leading-relaxed line-clamp-4">
            {project.description}
          </p>

          {/* Tech Pills */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 6).map((t) => (
              <span
                key={t}
                className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.07] text-zinc-300 hover:border-sky-400/40 hover:text-sky-200 hover:bg-sky-500/10 transition-colors"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 6 && (
              <span className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] text-zinc-500">
                +{project.tech.length - 6}
              </span>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center gap-3">
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium text-zinc-200 bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 hover:border-white/25 transition-colors"
          >
            <FaGithub className="w-3.5 h-3.5" />
            Source Code
          </motion.a>

          {project.demo && (
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-sky-200 bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/35 hover:border-sky-300/60 shadow-[0_0_20px_-8px_rgba(56,189,248,0.65)] transition-colors"
            >
              Live Site
              <ExternalLink className="w-3.5 h-3.5" />
            </motion.a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            index="04"
            eyebrow="Selected Work"
            title="Projects & engineering builds."
            subtitle="Full-stack platforms, AI applications, interactive 3D competition sites, and embedded IoT systems."
          />

          <a
            href="https://github.com/Heshan2691"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start md:self-auto mb-4 md:mb-16 px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-sky-400/35 transition-all shrink-0"
          >
            <FaGithub className="w-4 h-4" />
            All Repositories
            <ArrowUpRight className="w-4 h-4 text-sky-400" />
          </a>
        </div>

        {/* Category Filter */}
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
                    layoutId="projects-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-sky-500/15 border border-sky-400/35 shadow-[0_0_20px_-6px_rgba(56,189,248,0.5)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <ProjectCard key={project.title} project={project} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

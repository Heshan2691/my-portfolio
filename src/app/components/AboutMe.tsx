"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { MapPin, Cpu, Code2, Cloud, Layers, Terminal } from "lucide-react";
import SectionHeader from "./SectionHeader";

const stats = [
  { label: "Years Coding", value: "4+", detail: "Continuous building" },
  { label: "Projects Shipped", value: "10+", detail: "Web, Mobile & IoT" },
  { label: "Core Stacks", value: "5+", detail: "Full-Stack & AI" },
];

const focusAreas = [
  {
    icon: Code2,
    title: "Full-Stack Engineering",
    desc: "Next.js, React, Node.js, .NET & scalable APIs",
  },
  {
    icon: Cpu,
    title: "AI & Applied ML",
    desc: "LLM integrations, NLP pipelines & intelligent apps",
  },
  {
    icon: Cloud,
    title: "Cloud & Architecture",
    desc: "AWS, Docker, Azure, SQL/NoSQL & CI/CD",
  },
  {
    icon: Layers,
    title: "Product Craft",
    desc: "Clean interfaces, motion design & accessibility",
  },
];

const terminalLines = [
  "I am an IT undergraduate at the University of Moratuwa, specializing in Software Engineering and Artificial Intelligence.",
  "Over the past year, I've expanded from academic and community builds into real-world industry engineering — focusing on maintainable architecture, performance, and user delight.",
  "My curiosity spans full-stack web platforms, mobile apps, data science, cloud infrastructure, and embedded IoT systems, turning complex ideas into polished, production-ready products.",
];

export default function AboutMe() {
  const terminalRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(terminalRef, { once: true, amount: 0.35 });

  const [typedLines, setTypedLines] = useState<string[]>(() =>
    terminalLines.map(() => ""),
  );
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (!isInView || isDone) return;

    if (currentLine < terminalLines.length) {
      if (currentChar < terminalLines[currentLine].length) {
        const timeout = setTimeout(() => {
          setTypedLines((prev) => {
            const updated = [...prev];
            updated[currentLine] = terminalLines[currentLine].slice(
              0,
              currentChar + 1,
            );
            return updated;
          });
          setCurrentChar((c) => c + 1);
        }, 16);
        return () => clearTimeout(timeout);
      } else {
        const linePause = setTimeout(() => {
          setCurrentLine((l) => l + 1);
          setCurrentChar(0);
        }, 180);
        return () => clearTimeout(linePause);
      }
    } else {
      setIsDone(true);
    }
  }, [isInView, currentLine, currentChar, isDone]);

  return (
    <section id="about" className="relative py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Engineering with clarity, curiosity, and craft."
          subtitle="Bridging full-stack software engineering, artificial intelligence, and thoughtful user experiences."
        />

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Portrait Tile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="md:col-span-4 md:row-span-2 glass-panel glass-panel-hover rounded-3xl p-4 flex flex-col justify-between overflow-hidden group"
          >
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-zinc-900">
              <Image
                src="/profile_2.jpeg"
                alt="Heshan Yatigammana"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05050a]/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-2 rounded-xl bg-black/55 backdrop-blur-md border border-white/10">
                <div className="flex items-center gap-2 text-xs text-zinc-200">
                  <MapPin className="w-3.5 h-3.5 text-sky-400" />
                  <span>Sri Lanka</span>
                </div>
                <span className="font-mono text-[11px] text-emerald-400">
                  ● ONLINE
                </span>
              </div>
            </div>

            <div className="mt-4 px-1">
              <p className="font-mono text-xs text-zinc-500 uppercase tracking-wider">
                University of Moratuwa
              </p>
              <p className="text-sm text-zinc-300 mt-1">
                BSc (Hons) in Information Technology
              </p>
            </div>
          </motion.div>

          {/* Futuristic Mac Terminal Typing Bio Tile */}
          <motion.div
            ref={terminalRef}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="md:col-span-8 glass-panel glass-panel-hover rounded-3xl overflow-hidden flex flex-col justify-between"
          >
            {/* Mac Terminal Header Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.07] bg-[#070910]/80">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]/70" />
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]/70" />
                <span className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aaf29]/70" />
              </div>
              <div className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400">
                <Terminal className="w-3.5 h-3.5 text-sky-400" />
                <span>heshan@portfolio — ~/profile.sh</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400/90">
                {isDone ? "READY" : "TYPING..."}
              </span>
            </div>

            {/* Typing Terminal Output */}
            <div className="p-6 sm:p-7 font-mono text-sm sm:text-[15px] leading-relaxed bg-[#070910]/45 flex-1 min-h-[220px] space-y-3.5">
              {typedLines.map((line, idx) => {
                const isActiveLine = currentLine === idx && !isDone;
                const isVisible = idx <= currentLine || isDone;
                if (!isVisible) return null;

                return (
                  <div key={idx} className="flex items-start gap-2.5">
                    <span className="text-emerald-400 font-semibold select-none shrink-0">
                      &gt;
                    </span>
                    <p className="text-emerald-300/95">
                      {line}
                      {isActiveLine && (
                        <span className="inline-block w-2 h-4 ml-0.5 align-middle bg-emerald-400 animate-pulse" />
                      )}
                    </p>
                  </div>
                );
              })}

              {isDone && (
                <div className="flex items-center gap-2 pt-1 text-zinc-500">
                  <span className="text-sky-400 font-semibold">$</span>
                  <span className="inline-block w-2 h-4 bg-sky-400/80 animate-pulse" />
                </div>
              )}
            </div>

            {/* Subtle Code Metadata Strip */}
            <div className="px-6 py-4 border-t border-white/[0.07] bg-[#070910]/60 font-mono text-xs text-zinc-400 flex flex-wrap gap-x-6 gap-y-2">
              <span>
                <span className="text-sky-400">const</span> focus ={" "}
                <span className="text-emerald-300">
                  &quot;Full-Stack &amp; AI&quot;
                </span>
                ;
              </span>
              <span>
                <span className="text-sky-400">const</span> mindset ={" "}
                <span className="text-indigo-300">
                  &quot;Ship &amp; Iterate&quot;
                </span>
                ;
              </span>
            </div>
          </motion.div>

          {/* Clean 3-column stats inside 8-col container */}
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: 0.12 + idx * 0.06 }}
                className="glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col justify-between"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  {stat.detail}
                </span>
                <div className="mt-3">
                  <p className="text-3xl sm:text-4xl font-semibold tracking-tight text-gradient-cyber">
                    {stat.value}
                  </p>
                  <p className="text-sm text-zinc-300 mt-1">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Focus Areas Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="md:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-1"
          >
            {focusAreas.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="glass-panel glass-panel-hover rounded-2xl p-5 flex items-start gap-3.5"
              >
                <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-400 shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-white">{title}</h3>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

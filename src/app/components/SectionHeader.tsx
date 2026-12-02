"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  align = "left",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`mb-12 md:mb-16 ${isCenter ? "text-center mx-auto max-w-2xl" : "max-w-2xl"}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 mb-3 ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <span className="font-mono text-xs tracking-widest text-sky-400/90 px-2 py-0.5 rounded bg-sky-400/10 border border-sky-400/20">
          {index}
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-zinc-400 text-base md:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

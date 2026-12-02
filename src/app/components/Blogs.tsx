"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { FaMedium } from "react-icons/fa";
import SectionHeader from "./SectionHeader";

const blogs = [
  {
    title:
      "Augmenting Reality with Embedded Systems: Crafting Smart Wearables for AR",
    description:
      "Imagine slipping on a pair of sleek glasses that overlay digital instructions on a machine you’re fixing, or wearing a smart band that responds in real time — exploring how embedded hardware powers modern AR wearables.",
    link: "https://medium.com/@heshanmaduwantha2020/augmenting-reality-with-embedded-systems-crafting-smart-wearables-for-ar-ae70b50d1f19",
    platform: "Medium",
    tag: "Embedded & AR",
  },
];

export default function Blogs() {
  return (
    <section id="blogs" className="relative py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeader
            index="07"
            eyebrow="Writing"
            title="Articles & technical notes."
            subtitle="Thoughts on software engineering, embedded hardware, and emerging technologies."
          />
          <a
            href="https://medium.com/@heshanmaduwantha2020"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start md:self-auto mb-10 md:mb-16 px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-sky-400/35 transition-all shrink-0"
          >
            <FaMedium className="w-4 h-4" />
            Follow on Medium
            <ArrowUpRight className="w-4 h-4 text-sky-400" />
          </a>
        </div>

        <div
          className={`grid gap-6 ${
            blogs.length === 1
              ? "grid-cols-1"
              : blogs.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-3"
          }`}
        >
          {blogs.map((blog, index) => (
            <motion.a
              key={blog.title}
              href={blog.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-lg bg-sky-500/10 text-sky-300 border border-sky-400/20">
                      <BookOpen className="w-3.5 h-3.5" />
                      {blog.tag}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">
                      {blog.platform}
                    </span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-sky-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>

                <h3 className="text-xl sm:text-2xl font-semibold text-white group-hover:text-sky-300 transition-colors tracking-tight leading-snug">
                  {blog.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-3xl">
                  {blog.description}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.06] inline-flex items-center gap-2 text-sm font-medium text-sky-300">
                Read article
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

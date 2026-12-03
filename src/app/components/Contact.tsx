"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  ArrowUp,
  Loader2,
} from "lucide-react";
import { FaLinkedin, FaGithub, FaMedium } from "react-icons/fa";
import SectionHeader from "./SectionHeader";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formFeedback, setFormFeedback] = useState<{
    type: "" | "success" | "error";
    message: string;
  }>({ type: "", message: "" });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim();
    if (publicKey) {
      emailjs.init({ publicKey });
    }
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("heshanmaduwantha2020@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard fallback not required
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormFeedback({ type: "", message: "" });

    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim();
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim();
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim();

      if (!serviceId || !templateId || !publicKey) {
        throw new Error(
          "EmailJS environment variables are missing. Please check NEXT_PUBLIC_EMAILJS_* in Vercel Settings."
        );
      }

      const templateParams = {
        from_name: formState.name,
        from_email: formState.email,
        name: formState.name,
        email: formState.email,
        sender_email: formState.email,
        reply_to: formState.email,
        to_name: "Heshan",
        subject: `New Contact from ${formState.name} (${formState.email})`,
        message: formState.message,
      };

      await emailjs.send(serviceId, templateId, templateParams, { publicKey });

      setFormFeedback({
        type: "success",
        message:
          "Your message has been sent successfully! I'll get back to you soon.",
      });
      setFormState({ name: "", email: "", message: "" });
    } catch (error: unknown) {
      const errObj = error as { status?: number; text?: string; message?: string };
      console.error("EmailJS send failed:", {
        status: errObj?.status,
        text: errObj?.text,
        message: errObj?.message,
        error,
      });

      const detail = errObj?.text || errObj?.message;
      setFormFeedback({
        type: "error",
        message: detail
          ? `Unable to send message (${detail}). You can also email me directly at heshanmaduwantha2020@gmail.com.`
          : "Sorry, there was a problem sending your message. Please try again or email me directly.",
      });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        setFormFeedback({ type: "", message: "" });
      }, 8000);
    }
  };

  return (
    <section id="contact" className="relative pt-24 pb-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="09"
          eyebrow="Get In Touch"
          title="Let's build something impactful."
          subtitle="Have a role, product idea, or engineering collaboration in mind? Drop a message and let's talk."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Contact Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 font-mono text-xs mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Open to Opportunities
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                Contact Information
              </h3>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                Reach out directly via email or phone, or connect with me on
                LinkedIn and GitHub.
              </p>

              <div className="mt-8 space-y-5">
                {/* Email */}
                <div className="flex items-start justify-between gap-3 p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-400 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                        Email
                      </p>
                      <a
                        href="mailto:heshanmaduwantha2020@gmail.com"
                        className="text-sm text-zinc-200 hover:text-sky-300 transition-colors break-all"
                      >
                        heshanmaduwantha2020@gmail.com
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 text-zinc-400 hover:text-white transition-colors shrink-0"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-400/20 flex items-center justify-center text-indigo-400 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Phone
                    </p>
                    <a
                      href="tel:+94769255463"
                      className="text-sm text-zinc-200 hover:text-sky-300 transition-colors"
                    >
                      +94 76 925 5463
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Location
                    </p>
                    <p className="text-sm text-zinc-200">Sri Lanka (UTC+5:30)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="mt-8 pt-6 border-t border-white/[0.07]">
              <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 mb-3.5">
                Social Profiles
              </p>
              <div className="flex items-center gap-2.5">
                <a
                  href="https://www.linkedin.com/in/heshan-yatigammana-a67208283/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-sky-500/15 border border-white/[0.08] hover:border-sky-400/35 text-xs font-medium text-zinc-300 hover:text-sky-300 transition-all"
                >
                  <FaLinkedin className="w-4 h-4" />
                  LinkedIn
                </a>
                <a
                  href="https://github.com/Heshan2691"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/[0.08] hover:border-white/25 text-xs font-medium text-zinc-300 hover:text-white transition-all"
                >
                  <FaGithub className="w-4 h-4" />
                  GitHub
                </a>
                <a
                  href="https://medium.com/@heshanmaduwantha2020"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Medium"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/[0.08] hover:border-white/25 text-xs font-medium text-zinc-300 hover:text-white transition-all"
                >
                  <FaMedium className="w-4 h-4" />
                  Medium
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8"
          >
            <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight mb-6">
              Send a Message
            </h3>

            {formFeedback.message && (
              <div
                className={`mb-6 p-4 rounded-xl text-sm border ${
                  formFeedback.type === "success"
                    ? "bg-emerald-500/10 border-emerald-400/30 text-emerald-300"
                    : "bg-rose-500/10 border-rose-400/30 text-rose-300"
                }`}
              >
                {formFeedback.message}
              </div>
            )}

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="from_name"
                    className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="from_name"
                    name="from_name"
                    type="text"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    required
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20 transition-all text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="from_email"
                    className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    id="from_email"
                    name="from_email"
                    type="email"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    required
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20 transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  required
                  rows={5}
                  placeholder="Tell me about your project, opportunity, or just say hello..."
                  className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20 resize-none transition-all text-sm"
                />
              </div>

              {/* Hidden fields for EmailJS */}
              <input type="hidden" name="to_name" value="Heshan" />
              <input type="hidden" name="reply_to" value={formState.email} />
              <input
                type="hidden"
                name="sender_email"
                value={formState.email}
              />
              <input
                type="hidden"
                name="subject"
                value={`New Contact from ${formState.name} (${formState.email})`}
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-medium text-slate-950 bg-gradient-to-r from-sky-300 via-sky-400 to-indigo-400 hover:brightness-110 shadow-[0_0_28px_-6px_rgba(56,189,248,0.6)] disabled:opacity-60 transition-all w-full sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="mt-20 pt-8 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p className="font-mono">
            © {new Date().getFullYear()} Heshan Yatigammana. Crafted with
            Next.js &amp; Tailwind CSS.
          </p>
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 font-mono text-zinc-400 hover:text-sky-300 transition-colors"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </footer>
      </div>
    </section>
  );
}

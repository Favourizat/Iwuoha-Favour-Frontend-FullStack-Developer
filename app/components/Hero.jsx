"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, User, Terminal } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";
import { socialLinks } from "@/app/data/projects";

export default function Hero() {
  const [imageError, setImageError] = useState(false);

  const scrollToSection = (e, selector) => {
    e.preventDefault();
    const target = document.querySelector(selector);
    if (target) {
      const offsetPosition = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 overflow-hidden"
    >
      {/* Subtle Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[680px] h-[380px] rounded-full bg-emerald-500/10 blur-[120px]"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Text & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs sm:text-sm font-mono text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for Frontend Developer & Software Engineering Roles
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Building Digital Experiences{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                Through Code.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-zinc-200 font-medium leading-relaxed">
              I&apos;m <span className="text-white font-semibold">Iwuoha Favour</span>, a Software
              Developer focused on building responsive, functional, and user-centred web
              applications.
            </p>

            <p className="text-base text-zinc-400 leading-relaxed max-w-2xl">
              From clean frontend interfaces to reliable backend APIs and database integrations, I
              engineer scalable web products with maintainable code, thoughtful UX, and attention
              to real-world performance.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, "#projects")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-emerald-500 text-zinc-950 hover:bg-emerald-400 transition-all duration-200 shadow-lg shadow-emerald-500/20"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, "#contact")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-zinc-900 text-zinc-100 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/80 transition-all duration-200"
              >
                <Mail className="w-4 h-4 text-emerald-400" />
                Get In Touch
              </a>
            </div>

            {/* Social Links */}
            <div className="pt-4 flex items-center gap-5 border-t border-zinc-800/80 max-w-md">
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                Connect
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-emerald-500/50 transition-all"
                >
                  <SiGithub className="w-5 h-5" />
                </a>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-emerald-500/50 transition-all"
                >
                  <FaLinkedinIn className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Profile Image Placeholder */}
         
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              {/* Decorative Offset Frame */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border border-emerald-500/30 bg-emerald-500/5"
              />

              {/* Profile Image Container: Replace /public/images/profile.jpg with your photo */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 shadow-2xl flex items-center justify-center">
                {!imageError ? (
                  <img
                    src="/1001267261.jpg"
                    alt="Iwuoha Favour — Software Developer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-6 space-y-3">
                    <div className="w-20 h-20 rounded-2xl bg-zinc-800/90 border border-zinc-700 flex items-center justify-center text-emerald-400">
                      <User className="w-10 h-10" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-zinc-200">Iwuoha Favour</p>
                      <p className="text-xs font-mono text-zinc-500 mt-1">
                        public/images/profile.jpg
                      </p>
                    </div>
                  </div>
                )}

                {/* Floating Engineering Badge */}
                <div className="absolute bottom-4 left-4 right-4 px-4 py-3 rounded-2xl bg-zinc-950/90 backdrop-blur-md border border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-emerald-500/15 text-emerald-400">
                      <Terminal className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">Full-Stack Web Dev</p>
                      <p className="text-[11px] text-zinc-400">3+ Years Practical Experience</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Next.js / Node
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
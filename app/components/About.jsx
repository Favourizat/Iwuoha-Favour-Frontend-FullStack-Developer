"use client";

import { motion } from "framer-motion";
import {
  Layout,
  Server,
  Database,
  Webhook,
  Smartphone,
  Bug,
  Quote,
} from "lucide-react";

const highlights = [
  {
    title: "Frontend Development",
    description: "Building interactive, accessible interfaces with React.js, Next.js, and Tailwind CSS.",
    icon: Layout,
  },
  {
    title: "Backend Development",
    description: "Architecting server-side logic and authentication flows with Node.js and Express.js.",
    icon: Server,
  },
  {
    title: "Database Integration",
    description: "Designing structured schemas and queries across MongoDB, MySQL, PostgreSQL, and Prisma.",
    icon: Database,
  },
  {
    title: "API Development & Integration",
    description: "Creating RESTful endpoints and integrating third-party services such as payment gateways.",
    icon: Webhook,
  },
  {
    title: "Responsive Web Design",
    description: "Crafting fluid layouts that adapt cleanly across desktop, tablet, and mobile viewports.",
    icon: Smartphone,
  },
  {
    title: "Problem-Solving & Debugging",
    description: "Diagnosing bottlenecks, resolving edge cases, and writing clean, maintainable code.",
    icon: Bug,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 border-t border-zinc-900 bg-zinc-950/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
            01 // Background
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            A Little About Me
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Narrative & Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800">
              <span className="text-2xl font-extrabold text-emerald-400">3+</span>
              <span className="text-sm text-zinc-300 leading-tight">
                Years of Practical Experience in Web Development
              </span>
            </div>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              I&apos;m a software developer with practical experience building modern web
              applications, developing responsive interfaces, integrating APIs, and implementing
              backend functionality. I enjoy turning ideas into functional digital products,
              solving technical problems, and continuously improving my skills through hands-on
              projects.
            </p>

            {/* Professional Approach Callout */}
            <div className="p-6 rounded-2xl bg-linear-to-br from-zinc-900 to-zinc-900/50 border border-zinc-800 relative">
              <Quote className="w-6 h-6 text-emerald-400/50 mb-3" />
              <p className="text-base font-medium text-white italic leading-relaxed">
                &ldquo;I believe good software goes beyond appearance. It should be functional,
                reliable, maintainable, and intuitive to use.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Core Strengths Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="p-5 rounded-2xl bg-zinc-900/70 border border-zinc-800/90 hover:border-emerald-500/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
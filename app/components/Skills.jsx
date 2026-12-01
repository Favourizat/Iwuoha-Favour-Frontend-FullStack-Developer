"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/app/data/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-28 border-t border-zinc-900 bg-zinc-950"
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
            02 // Tech Stack
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Technologies I Work With
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            A focused set of modern frontend, backend, database, and developer tools I use to
            build and ship production-ready applications.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: categoryIndex * 0.08 }}
              className="p-6 sm:p-7 rounded-2xl bg-zinc-900/60 border border-zinc-800/90 hover:border-zinc-700 transition-colors"
            >
              <div className="mb-5">
                <h3 className="text-lg font-bold text-white">{category.title}</h3>
                <p className="text-sm text-zinc-400 mt-1">{category.description}</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {category.skills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="flex items-center gap-3 p-3 rounded-xl bg-zinc-950/90 border border-zinc-800/80 hover:border-emerald-500/40 hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <Icon
                        className="w-5 h-5 shrink-0"
                        style={{ color: skill.color }}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium text-zinc-200 truncate">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
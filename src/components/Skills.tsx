"use client";

import { motion } from "framer-motion";

const categories = [
  {
    title: "Backend & APIs",
    skills: ["TypeScript", "JavaScript", "NestJS", "Express.js", "API integration", "MySQL"],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "HTML", "CSS"],
  },
  {
    title: "Development tools",
    skills: ["Postman", "Git", "GitHub", "Docker (personal projects)"],
  },
  {
    title: "AI assistants",
    skills: ["GitHub Copilot", "Claude"],
  },
];

export function Skills() {
  return (
    <section className="py-28 px-6 md:px-12 max-w-7xl mx-auto border-t border-neutral-200 dark:border-white/5">
      <div className="mb-16">
        <span className="text-xs uppercase tracking-[0.25em] font-mono text-cyan-600 dark:text-cyan-400">
          Technical Skills
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif text-neutral-900 dark:text-white mt-2">
          Technologies & Tools.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-3xl border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-white/[0.02]"
          >
            <h3 className="text-sm font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 mb-4">
              {cat.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-neutral-200/70 dark:bg-white/5 text-neutral-800 dark:text-neutral-200 border border-neutral-300/50 dark:border-white/10"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

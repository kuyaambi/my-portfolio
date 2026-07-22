"use client";

import { motion } from "framer-motion";

const timeline = [
  {
    period: "2023 — Present",
    role: "Senior Frontend Engineer",
    company: "Arvie Design Studio",
    description: "Leading frontend development for enterprise design systems and SaaS products with Next.js and TypeScript.",
  },
  {
    period: "2021 — 2023",
    role: "Full Stack Developer",
    company: "Nexus Digital Agency",
    description: "Architected real-time client dashboards and implemented micro-service backends using Node.js & PostgreSQL.",
  },
  {
    period: "2019 — 2021",
    role: "UI/UX Designer & Engineer",
    company: "Lumina Labs",
    description: "Created interactive component libraries, wireframes, and design specs for client web apps.",
  },
];

export function Experience() {
  return (
    <section className="py-28 px-6 md:px-12 max-w-7xl mx-auto border-t border-neutral-200 dark:border-white/5">
      <div className="mb-16">
        <span className="text-xs uppercase tracking-[0.25em] font-mono text-cyan-600 dark:text-cyan-400">
          Journey
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif text-neutral-900 dark:text-white mt-2">
          Work Experience.
        </h2>
      </div>

      <div className="relative border-l border-neutral-300 dark:border-white/10 ml-3 md:ml-6 space-y-12">
        {timeline.map((item, index) => (
          <motion.div
            key={item.role + item.company}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            className="relative pl-8 md:pl-12"
          >
            {/* Dot */}
            <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-cyan-500 ring-4 ring-neutral-100 dark:ring-neutral-950" />

            <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-widest">
              {item.period}
            </span>
            <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mt-1">
              {item.role} <span className="font-light text-neutral-500">at {item.company}</span>
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light mt-2 max-w-xl leading-relaxed">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Boarding House Management System",
    category: "Personal project · Demo",
    description: "A web app prototype for tracking boarding houses, their rooms, and the occupants of each room.",
    githubUrl: "https://github.com/kuyaambi/bh-project-demo-only",
  },
  {
    title: "Barangay Health Records and Resident Profiling",
    category: "Academic team project · 2024",
    description: "Our team built a system for resident profiles, family records, and individual health records. I helped develop tools for barangay staff to prepare health reports for local government.",
  },
];

export function Projects() {
  return (
    <section id="works" className="py-28 px-6 md:px-12 max-w-7xl mx-auto">
      <h2 className="text-3xl sm:text-5xl font-serif mb-12">Selected Projects.</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="rounded-3xl border border-neutral-200 dark:border-white/10 dark:bg-white/[0.02] p-8"
          >
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              {project.category}
            </span>
            <h3 className="text-xl font-semibold mt-4 mb-2">{project.title}</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{project.description}</p>
            {project.githubUrl && (
              <a href={project.githubUrl} className="mt-6 inline-flex items-center gap-2 text-sm font-medium hover:underline">
                View on GitHub <ExternalLink size={16} />
              </a>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
}

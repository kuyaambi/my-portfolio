"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Code2 } from "lucide-react";

const credentials = [
  {
    icon: GraduationCap,
    title: "Certificate of Computer Technology",
    description: "University of San Carlos · Feb 2025",
  },
  {
    icon: Award,
    title: "GitHub Copilot Certification",
    description: "GH-300 · Aug 2026",
  },
  {
    icon: Code2,
    title: "Certified Entry-Level JavaScript Programmer",
    description: "JSE · Aug 2025",
  },
];

export function Credentials() {
  return (
    <section id="credentials" className="py-28 px-6 md:px-12 max-w-7xl mx-auto border-t border-neutral-200 dark:border-white/5">
      <div className="mb-16">
        <span className="text-xs uppercase tracking-[0.25em] font-mono text-cyan-600 dark:text-cyan-400">
          Credentials
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif text-neutral-900 dark:text-white mt-2">
          Education & Certifications.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {credentials.map((credential, index) => {
          const Icon = credential.icon;
          return (
            <motion.div
              key={credential.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-white/[0.02] hover:bg-neutral-100 dark:hover:bg-white/[0.04] transition-all group"
            >
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 dark:bg-cyan-400/10 flex items-center justify-center text-cyan-600 dark:text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-3">
                {credential.title}
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                {credential.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

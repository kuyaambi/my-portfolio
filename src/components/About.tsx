"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Download } from "lucide-react";
import profileImage from "../../public/profile.jpg";

const stats = [
  { label: "Years Experience", value: "3+" },
  { label: "Projects Completed", value: "10+" },
  { label: "Satisfied Clients", value: "15+" },
];

export function About() {
  return (
    <section id="about" className="py-28 px-6 md:px-12 max-w-7xl mx-auto border-t border-neutral-200 dark:border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Portrait */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative aspect-4/5 rounded-3xl overflow-hidden border border-neutral-200 dark:border-white/10">
            <Image
              src={profileImage}
              alt="About Portrait"
              fill
              className="object-cover"
            />
          </div>
        </motion.div>

        {/* Right: Bio */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col gap-6"
        >
          <span className="text-xs uppercase tracking-[0.25em] font-mono text-cyan-600 dark:text-cyan-400">
            About Me
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-neutral-900 dark:text-white">
            Driven by Innovation, Built for Impact.
          </h2>

          <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
            I design and develop digital experiences that balance aesthetics, performance, and functionality. Specializing in full-stack development, I transform ideas into fast, scalable, and user-focused applications that are crafted with precision and built for growth.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 py-6 border-y border-neutral-200 dark:border-white/10">
            {stats.map((s) => (
              <div key={s.label}>
                <span className="text-2xl sm:text-4xl font-serif font-bold text-neutral-900 dark:text-white">
                  {s.value}
                </span>
                <p className="text-[10px] uppercase font-mono tracking-wider text-neutral-500 mt-1">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          <div>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 transition-colors"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

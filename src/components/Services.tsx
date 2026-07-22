"use client";

import { motion } from "framer-motion";
import { Layout, Code2, Server, Smartphone, Database, Palette } from "lucide-react";

const services = [
  {
    icon: Layout,
    title: "Frontend Development",
    description: "Building responsive, highly accessible, and performance-focused interfaces using Next.js and Tailwind.",
  },
  {
    icon: Server,
    title: "Backend Architecture",
    description: "Designing resilient REST & GraphQL APIs, microservices, and serverless infrastructures.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Creating intuitive user flows, polished visual systems, and component-driven wireframes.",
  },
  {
    icon: Code2,
    title: "Full Stack Solutions",
    description: "End-to-end web application development tailored from ground-up architecture to deployment.",
  },
  {
    icon: Database,
    title: "Database Design",
    description: "Modeling scalable data structures with SQL/NoSQL systems, ORMs, and efficient queries.",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Cross-platform mobile experiences crafted for performance and native interactions.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-28 px-6 md:px-12 max-w-7xl mx-auto border-t border-neutral-200 dark:border-white/5">
      <div className="mb-16">
        <span className="text-xs uppercase tracking-[0.25em] font-mono text-cyan-600 dark:text-cyan-400">
          Services
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif text-neutral-900 dark:text-white mt-2">
          Solutions offered.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.title}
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
                {service.title}
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

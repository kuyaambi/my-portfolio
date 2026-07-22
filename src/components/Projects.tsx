'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
}

const projects: Project[] = [
  {
    title: 'Vesper Design System',
    category: 'Web Application',
    description:
      'An enterprise-ready component library and accessibility engine built for multi-brand design alignment.',
    image:
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=1000',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Aether AI Analytics',
    category: 'SaaS Dashboard',
    description:
      'Real-time AI telemetry monitoring platform with dynamic charting and anomaly detection alerts.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000',
    tags: ['React', 'Python', 'FastAPI', 'Tailwind'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Lumina Workspace',
    category: 'Productivity Tool',
    description:
      'A spatial canvas notes app designed for distributed creative teams with live collaborative editing.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000',
    tags: ['Next.js', 'WebSockets', 'Prisma', 'PostgreSQL'],
    liveUrl: '#',
    githubUrl: '#',
  },
];

export function Projects() {
  return (
    <section id="works" className="py-28 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] font-mono text-cyan-600 dark:text-cyan-400">
            Selected Works
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-neutral-900 dark:text-white mt-2">
            Crafted with precision.
          </h2>
        </div>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md font-light">
          A collection of digital products, design systems, and web applications
          built with modern tools.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="group relative flex flex-col rounded-3xl border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-white/[0.02] overflow-hidden hover:border-neutral-300 dark:hover:border-white/25 transition-all duration-300"
          >
            {/* Thumbnail */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-200 dark:bg-neutral-900">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase bg-neutral-950/70 text-white backdrop-blur-md border border-white/10">
                  {project.category}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col flex-grow p-6">
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2 flex items-center justify-between group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
                {project.title}
                <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h3>

              <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-neutral-200/60 dark:bg-white/5 text-neutral-700 dark:text-neutral-300 border border-neutral-300/40 dark:border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-4 border-t border-neutral-200 dark:border-white/5">
                <a
                  href={project.liveUrl}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2 rounded-full text-xs font-medium text-neutral-900 dark:text-white bg-neutral-200 dark:bg-white/10 hover:bg-neutral-300 dark:hover:bg-white/20 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Live Demo
                </a>
                <a
                  href={project.githubUrl}
                  className="p-2 rounded-full text-neutral-700 dark:text-neutral-300 bg-neutral-200/50 dark:bg-white/5 hover:bg-neutral-300 dark:hover:bg-white/10 transition-colors"
                  aria-label="GitHub Repository"
                >
                  <svg
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

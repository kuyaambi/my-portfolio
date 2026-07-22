"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Code, PenTool } from "lucide-react";
import { CTAButtons } from "./CTAButtons";
import { ScrollIndicator } from "./ScrollIndicator";
import profileImage from "../../public/profile.jpg";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section
      ref={containerRef}
      className="relative w-screen min-h-screen flex items-center justify-center pt-24 pb-16 px-6 md:px-12 overflow-hidden"
    >
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        {/* Content Column */}
        <motion.div
          style={{ y: textY }}
          className="lg:col-span-7 flex flex-col items-start gap-6 text-left"
        >
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-neutral-200 dark:border-white/10 bg-neutral-100/80 dark:bg-white/5 backdrop-blur-md shadow-sm"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-medium tracking-widest uppercase text-neutral-700 dark:text-neutral-300">
              Available for new projects
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-4xl sm:text-6xl xl:text-7xl font-serif tracking-tight text-neutral-900 dark:text-white leading-[1.1]"
          >
            Engineering Seamless Experiences{" "}
            <em className="italic font-light text-cyan-600 dark:text-cyan-200">
              Through Code and Creativity.
            </em>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-xl font-light leading-relaxed"
          >
            Delivering impactful digital experiences through clean code,
            intuitive interfaces, and scalable full-stack solutions engineered
            for performance and usability.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="pt-2"
          >
            <CTAButtons />
          </motion.div>

          {/* Client Logos / Proof Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-8 pt-8 border-t border-neutral-200 dark:border-white/10 w-full"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-500 font-mono block mb-4">
              Trusted by industry leaders
            </span>
            <div className="flex flex-wrap items-center gap-8 text-neutral-400 dark:text-neutral-500 font-serif text-sm tracking-widest">
              <span>VELOCITY</span>
              <span>NEXUS</span>
              <span>ORBIT</span>
              <span>LUMINA</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Visual Column / Portrait Card */}
        <motion.div
          style={{ y: imageY }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="lg:col-span-5 relative flex justify-center"
        >
          <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-3xl overflow-hidden border border-neutral-200 dark:border-white/10 shadow-xl dark:shadow-2xl bg-neutral-100 dark:bg-neutral-900/50 backdrop-blur-sm group">
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-200/60 dark:from-neutral-950 via-transparent to-transparent z-10 opacity-80" />

            <Image
              //   src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1000"
              src={profileImage}
              alt="Portrait"
              fill
              priority
              className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
            />

            {/* Floating Glassmorphism Badge 1 */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-6 -left-4 z-20 p-3 rounded-2xl bg-white/80 dark:bg-neutral-950/60 backdrop-blur-xl border border-neutral-200 dark:border-white/15 shadow-xl flex items-center gap-3"
            >
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                <PenTool className="w-4 h-4" />
              </div>
              <div className="pr-2">
                <p className="text-[10px] text-neutral-500 dark:text-neutral-400 font-mono uppercase">
                  Role
                </p>
                <p className="text-xs font-semibold text-neutral-900 dark:text-white">
                  FullStack Developer
                </p>
              </div>
            </motion.div>

            {/* Floating Glassmorphism Badge 2 */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="absolute bottom-10 -right-4 z-20 p-3 rounded-2xl bg-white/80 dark:bg-neutral-950/60 backdrop-blur-xl border border-neutral-200 dark:border-white/15 shadow-xl flex items-center gap-3"
            >
              <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <Code className="w-4 h-4" />
              </div>
              <div className="pr-2">
                <p className="text-[10px] text-neutral-500 dark:text-neutral-400 font-mono uppercase">
                  Stack
                </p>
                <p className="text-xs font-semibold text-neutral-900 dark:text-white">
                  Next.js & TypeScript
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  );
}

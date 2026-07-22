"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Background() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div
      ref={ref}
      className="fixed inset-0 -z-10 overflow-hidden bg-neutral-50 dark:bg-neutral-950 pointer-events-none transition-colors duration-300"
    >
      {/* Radial Gradient Glows */}
      <motion.div
        style={{ y: y1, opacity }}
        className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full bg-gradient-to-tr from-cyan-400/20 via-sky-300/10 to-transparent dark:from-cyan-500/20 dark:via-sky-500/10 blur-[120px]"
      />
      <motion.div
        style={{ y: y2, opacity }}
        className="absolute top-[20%] -right-[15%] w-[65vw] h-[65vw] max-w-[900px] max-h-[900px] rounded-full bg-gradient-to-bl from-blue-400/15 via-indigo-300/10 to-transparent dark:from-blue-600/15 dark:via-indigo-500/10 blur-[140px]"
      />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
    </div>
  );
}

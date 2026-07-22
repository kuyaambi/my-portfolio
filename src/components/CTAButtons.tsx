"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function CTAButtons() {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Link
          href="#works"
          className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-all shadow-md"
        >
          Explore Work
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>

      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Link
          href="#about"
          className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-neutral-300 dark:border-white/20 text-neutral-900 dark:text-white text-xs font-bold uppercase tracking-widest hover:bg-neutral-200/50 dark:hover:bg-white/10 transition-all backdrop-blur-sm"
        >
          Learn More
          <ArrowRight className="w-4 h-4 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
        </Link>
      </motion.div>
    </div>
  );
}

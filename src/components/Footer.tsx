"use client";

import { ArrowUp } from "lucide-react";
import Link from "next/link";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-neutral-200 dark:border-white/10 py-12 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-2">
        <span className="font-serif font-bold text-lg text-neutral-900 dark:text-white tracking-widest">ARVIE</span>
        <span className="text-xs text-neutral-500 font-mono">© {new Date().getFullYear()} All rights reserved.</span>
      </div>

      <div className="flex items-center gap-6 text-xs text-neutral-600 dark:text-neutral-400">
        <Link href="#works" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Projects</Link>
        <Link href="#experience" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Experience</Link>
        <Link href="#about" className="hover:text-neutral-900 dark:hover:text-white transition-colors">About</Link>
        <Link href="#contact" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Contact</Link>
      </div>

      <button
        onClick={scrollToTop}
        className="p-3 rounded-full border border-neutral-300 dark:border-white/10 bg-neutral-100 dark:bg-white/5 hover:bg-neutral-200 dark:hover:bg-white/10 text-neutral-800 dark:text-neutral-200 transition-colors"
        aria-label="Back to top"
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </footer>
  );
}

"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-28 px-6 md:px-12 max-w-7xl mx-auto border-t border-neutral-200 dark:border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Info */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-mono text-cyan-600 dark:text-cyan-400">
              Get in Touch
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif text-neutral-900 dark:text-white mt-2">
              Let&apos;s create together.
            </h2>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed mt-4">
              Have an exciting project, design inquiry, or just want to connect? Send me a message and I’ll get back to you shortly.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-xs text-neutral-700 dark:text-neutral-300 font-mono">
              <Mail className="w-4 h-4 text-cyan-500" />
              ingalarvie@gmail.com
            </div>
            <div className="flex items-center gap-3 text-xs text-neutral-700 dark:text-neutral-300 font-mono">
              <MapPin className="w-4 h-4 text-cyan-500" />
              Cebu, Philippines / Remote
            </div>
          </div>
        </div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={(e) => e.preventDefault()}
          className="lg:col-span-7 flex flex-col gap-4 p-8 rounded-3xl border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-white/[0.02]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full px-4 py-3 rounded-2xl bg-neutral-200/50 dark:bg-white/5 border border-neutral-300/60 dark:border-white/10 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-cyan-500"
              required
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 rounded-2xl bg-neutral-200/50 dark:bg-white/5 border border-neutral-300/60 dark:border-white/10 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-cyan-500"
              required
            />
          </div>
          <input
            type="text"
            placeholder="Subject"
            className="w-full px-4 py-3 rounded-2xl bg-neutral-200/50 dark:bg-white/5 border border-neutral-300/60 dark:border-white/10 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-cyan-500"
            required
          />
          <textarea
            rows={5}
            placeholder="Your message..."
            className="w-full px-4 py-3 rounded-2xl bg-neutral-200/50 dark:bg-white/5 border border-neutral-300/60 dark:border-white/10 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-cyan-500 resize-none"
            required
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 transition-colors mt-2"
          >
            Send Message
            <Send className="w-3.5 h-3.5" />
          </button>
        </motion.form>
      </div>
    </section>
  );
}

import { Mail, MapPin } from "lucide-react";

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
              Let&apos;s connect.
            </h2>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed mt-4">
              Email me about software development roles, API integrations, or my projects.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-xs text-neutral-700 dark:text-neutral-300 font-mono">
              <Mail className="w-4 h-4 text-cyan-500" />
              <a href="mailto:ingalarvie@gmail.com" className="hover:underline">ingalarvie@gmail.com</a>
            </div>
            <div className="flex items-center gap-3 text-xs text-neutral-700 dark:text-neutral-300 font-mono">
              <MapPin className="w-4 h-4 text-cyan-500" />
              Cebu, Philippines
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center divide-y divide-neutral-300 dark:divide-white/15">
          <a className="py-4 hover:underline" href="https://www.linkedin.com/in/arvie-ingal-32310524a">LinkedIn ↗</a>
          <a className="py-4 hover:underline" href="https://github.com/kuyaambi">GitHub ↗</a>
          <a className="py-4 hover:underline" href="https://github.com/arvieingal">Academic GitHub ↗</a>
        </div>
      </div>
    </section>
  );
}

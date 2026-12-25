import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Background } from "@/components/Background";
import { Projects } from "@/components/Projects";
import { Credentials } from "@/components/Credentials";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white transition-colors duration-300 selection:bg-cyan-500 selection:text-neutral-950 overflow-x-hidden">
      <Background />
      <Navbar />
      <Hero />
      <Experience />
      <Projects />
      <About />
      <Skills />
      <Credentials />
      <Contact />
      <Footer />
    </main>
  );
}

import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hackathons } from "@/components/Hackathons";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { OpenSource } from "@/components/OpenSource";
import { SelectedWork } from "@/components/SelectedWork";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <Navbar />
      <main>
        <Hero />
        <SelectedWork />
        <About />
        <Skills />
        <Experience />
        <Hackathons />
        <OpenSource />
        <Contact />
      </main>
      <footer className="border-t border-neutral-100 px-6 py-8 text-center text-sm text-neutral-500">
        © {new Date().getFullYear()} Shivam Tiwari
      </footer>
    </div>
  );
}

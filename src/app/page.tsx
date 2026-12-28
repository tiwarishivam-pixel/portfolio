import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hackathons } from "@/components/Hackathons";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { OpenSource } from "@/components/OpenSource";
import { SelectedWork } from "@/components/SelectedWork";
import { SiteFooter } from "@/components/SiteFooter";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <div className="site-shell">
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
      <SiteFooter />
    </div>
  );
}

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Services } from "./components/Services";
import { Timeline } from "./components/Timeline";
import { Portfolio } from "./components/Portfolio";
import { FAQ } from "./components/FAQ";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Qualifications", href: "#timeline" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" }
];

export default function App() {
  return (
    <div id="portfolio-app-root" className="min-h-screen bg-[#0A0E17] text-slate-100 selection:bg-cyan-500/20 selection:text-cyan-300 antialiased font-sans">
      {/* Dynamic Header */}
      <Navbar navItems={NAV_ITEMS} />

      {/* Main Portfolio Sections */}
      <main id="portfolio-main-content">
        <Hero />
        <About />
        <Skills />
        <Services />
        <Timeline />
        <Portfolio />
        <FAQ />
        <Contact />
      </main>

      {/* Slim Dark Footer */}
      <Footer navItems={NAV_ITEMS} />
    </div>
  );
}

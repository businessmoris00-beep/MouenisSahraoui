import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Icon } from "./Icon";

interface NavbarProps {
  navItems: { label: string; href: string }[];
}

export function Navbar({ navItems }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#0A0E17]/80 backdrop-blur-md border-b border-white/5 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            id="nav-logo"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="flex items-center gap-2 group focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded-md"
          >
            <span className="w-9 h-9 rounded-lg bg-gradient-primary flex items-center justify-center font-bold text-white text-base shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              MS
            </span>
            <div className="flex flex-col">
              <span className="text-white font-semibold text-sm tracking-wide group-hover:text-cyan-300 transition-colors">
                Mouenis Sahraoui
              </span>
              <span className="text-[10px] text-slate-400 tracking-wider uppercase font-medium">
                Business & Marketing
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                id={`nav-link-${item.label.toLowerCase()}`}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative group py-1"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              href="#contact"
              id="nav-cta"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-500/30 text-white text-xs font-semibold hover:bg-white/10 transition-all duration-300 flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              Consultation
              <Icon name="ArrowUpRight" size={13} className="text-cyan-400" />
            </a>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            id="mobile-menu-trigger"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-overlay"
            aria-label="Toggle Navigation Menu"
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-nav-overlay"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="fixed inset-0 z-40 md:hidden bg-[#0A0E17]/95 backdrop-blur-xl pt-24 px-6 flex flex-col justify-between pb-10"
          >
            <nav className="flex flex-col gap-6 text-center">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  id={`mobile-nav-link-${item.label.toLowerCase()}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-xl font-medium text-slate-200 hover:text-white transition-colors py-2 border-b border-white/5"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col gap-4 text-center items-center"
            >
              <div className="h-[1px] w-full bg-white/10 max-w-xs mb-4" />
              <p className="text-xs text-slate-400">Available for global engagements</p>
              <a
                href="#contact"
                id="mobile-nav-cta"
                onClick={(e) => handleNavClick(e, "#contact")}
                className="w-full max-w-xs py-3 rounded-xl bg-gradient-primary text-white text-sm font-semibold shadow-lg shadow-cyan-500/20 active:scale-[0.98] transition-transform"
              >
                Book Strategic Call
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

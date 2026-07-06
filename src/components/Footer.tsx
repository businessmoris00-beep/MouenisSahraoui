import React from "react";
import { PERSONAL_INFO } from "../data";
import { Icon } from "./Icon";

interface FooterProps {
  navItems: { label: string; href: string }[];
}

export function Footer({ navItems }: FooterProps) {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="relative bg-[#06080F] overflow-hidden">
      {/* Top Thin Gradient Border */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-blue-500/20 via-cyan-400/40 to-emerald-400/20" />

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b border-white/5 pb-10 mb-10">
          
          {/* Logo Name & Title */}
          <div className="flex flex-col text-center md:text-left gap-1.5">
            <span className="text-white font-extrabold text-lg tracking-tight">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-xs text-slate-400 font-medium tracking-wider uppercase font-mono">
              {PERSONAL_INFO.role} — MBA · PMP®
            </span>
          </div>

          {/* Quick Nav Re-links */}
          <nav className="flex flex-wrap justify-center gap-6 md:gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                id={`footer-link-${item.label.toLowerCase()}`}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-xs font-semibold text-slate-400 hover:text-white transition-colors uppercase tracking-wider focus:outline-none focus:ring-1 focus:ring-cyan-400 px-1 py-0.5 rounded"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mouenis Sahraoui LinkedIn Profile"
              className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 hover:border-cyan-500/20 hover:bg-cyan-950/20 text-slate-400 hover:text-white flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              <Icon name="Linkedin" size={16} />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Send direct Email inquiry"
              className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 hover:border-cyan-500/20 hover:bg-cyan-950/20 text-slate-400 hover:text-white flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              <Icon name="Mail" size={16} />
            </a>
          </div>
        </div>

        {/* Legal info & Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <p className="text-[11px] text-slate-500 font-medium">
            &copy; {currentYear} Mouenis Sahraoui. All Rights Reserved. Designed under premium Apple architectural models.
          </p>
          <div className="flex items-center gap-4 text-[10px] text-slate-600 font-mono">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
              100% Fully Responsive
            </span>
            <span>·</span>
            <span>SEO Optimized</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

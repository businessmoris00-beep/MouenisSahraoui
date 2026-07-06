import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CASE_STUDIES } from "../data";
import { CaseStudy } from "../types";
import { Icon } from "./Icon";

export function Portfolio() {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  // Lock body scroll when modal is active
  useEffect(() => {
    if (selectedStudy) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedStudy]);

  // Escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedStudy(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      id="portfolio"
      className="relative py-24 md:py-32 bg-[#0A0E17]/50 border-t border-white/5"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 right-10 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2 block font-mono">
            Strategic Outcomes
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Proven Growth & Case Studies
          </h2>
          <p className="text-slate-400 text-base md:text-lg">
            A selection of actual business challenges resolved through structured planning, multi-channel marketing overhauls, and robust PMO execution.
          </p>
        </div>

        {/* Case Studies Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {CASE_STUDIES.map((study) => (
            <motion.div
              key={study.id}
              variants={cardVariants}
              onClick={() => setSelectedStudy(study)}
              className="glass-panel rounded-2xl overflow-hidden border border-white/5 shadow-xl flex flex-col justify-between cursor-pointer group hover:border-cyan-500/20 hover:shadow-cyan-500/5 hover:-translate-y-2 transition-all duration-300"
            >
              <div>
                {/* Abstract Visual Cover Motif (Premium CSS Artwork instead of Stock Photos) */}
                <div className="relative h-44 w-full bg-[#0E1626] overflow-hidden border-b border-white/5 flex items-center justify-center">
                  {/* Styled CSS abstract layout */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-25" />
                  
                  {/* Glowing background linear gradient representing charts */}
                  <div
                    className="absolute -bottom-10 w-4/5 h-2/3 rounded-t-xl opacity-35 blur-xl"
                    style={{
                      background: `linear-gradient(135deg, ${study.gradientFrom} 0%, ${study.gradientTo} 100%)`,
                    }}
                  />

                  {/* Quantified Outcome display centered over abstract backdrop */}
                  <div className="relative flex flex-col items-center z-10 text-center px-4">
                    <span className="text-4xl md:text-5xl font-extrabold text-white tracking-tight select-none">
                      {study.metric}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest font-mono text-cyan-400 font-bold mt-1 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/10">
                      {study.metricLabel}
                    </span>
                  </div>

                  {/* Corner tag representing industry */}
                  <span className="absolute top-4 left-4 text-[10px] font-mono uppercase tracking-widest font-semibold bg-white/5 text-slate-300 px-2.5 py-1 rounded-md border border-white/5 shadow-md">
                    {study.industry}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-4 group-hover:text-cyan-300 transition-colors leading-snug">
                    {study.title}
                  </h3>

                  {/* Structured Problem Solving Grid */}
                  <div className="space-y-3.5 mb-6">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-mono font-bold tracking-wider text-slate-500 uppercase">
                        The Challenge
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed font-normal mt-0.5 line-clamp-2">
                        {study.challenge}
                      </p>
                    </div>

                    <div className="flex flex-col">
                      <span className="text-[10px] font-mono font-bold tracking-wider text-slate-500 uppercase">
                        The Approach
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed font-normal mt-0.5 line-clamp-2">
                        {study.approach}
                      </p>
                    </div>

                    <div className="flex flex-col">
                      <span className="text-[10px] font-mono font-bold tracking-wider text-emerald-400 uppercase">
                        The Outcome
                      </span>
                      <p className="text-xs text-emerald-300 leading-relaxed font-semibold mt-0.5 line-clamp-1">
                        {study.result}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* View details footer click panel */}
              <div className="p-6 pt-0 mt-auto border-t border-white/5 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5 max-w-[70%]">
                  {study.tags.slice(0, 2).map((tag, i) => (
                    <span
                      key={i}
                      className="text-[9px] font-medium tracking-wide text-slate-400 bg-white/5 px-2 py-0.5 rounded border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <span className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 group-hover:translate-x-1 transition-all">
                  Case analysis
                  <Icon name="ArrowUpRight" size={13} />
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Case Study Detail Modal Overlay */}
      <AnimatePresence>
        {selectedStudy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedStudy(null)}
              className="absolute inset-0 bg-[#06080F]/85 backdrop-blur-md cursor-zoom-out"
            />

            {/* Modal Sheet Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0A0E17]/95 border border-white/10 rounded-3xl shadow-2xl p-6 md:p-8 z-10 scrollbar-thin"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              {/* Corner abstract visual matching gradient */}
              <div
                className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10 blur-3xl pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, ${selectedStudy.gradientFrom} 0%, ${selectedStudy.gradientTo} 100%)`,
                }}
              />

              {/* Close Button */}
              <button
                onClick={() => setSelectedStudy(null)}
                aria-label="Close Modal"
                className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center rounded-full bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 text-slate-400 hover:text-white transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                <Icon name="X" size={18} />
              </button>

              {/* Modal Header */}
              <div className="mb-8">
                <span className="text-[10px] font-mono uppercase tracking-widest font-semibold bg-cyan-950/40 text-cyan-400 px-3 py-1 rounded-md border border-cyan-500/10 inline-block mb-3.5">
                  {selectedStudy.industry}
                </span>
                <h2
                  id="modal-title"
                  className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight pr-8"
                >
                  {selectedStudy.title}
                </h2>
              </div>

              {/* Quantified Metric Callout Panel */}
              <div className="bg-[#0e1626]/80 rounded-2xl p-5 border border-white/5 flex flex-col sm:flex-row items-center sm:justify-between gap-4 mb-8">
                <div className="text-center sm:text-left">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                    Audited Outcome Delivered
                  </span>
                  <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                    Quantified results audited during post-project evaluation sprints.
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center bg-white/5 px-6 py-3 rounded-xl border border-white/5 min-w-[150px] shadow-sm shrink-0">
                  <span className="text-3xl font-extrabold text-gradient">
                    {selectedStudy.metric}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold mt-0.5">
                    {selectedStudy.metricLabel}
                  </span>
                </div>
              </div>

              {/* Main Narrative Sections */}
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-mono font-bold tracking-wider text-cyan-400 uppercase mb-2">
                    1.0 The Business Challenge
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    {selectedStudy.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono font-bold tracking-wider text-cyan-400 uppercase mb-2">
                    2.0 The Strategic Approach
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    {selectedStudy.approach}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono font-bold tracking-wider text-emerald-400 uppercase mb-2">
                    3.0 Complete Resolution Narrative
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal mb-3">
                    {selectedStudy.fullDescription}
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    By coordinating cross-functional squads under PMP directives, we cut communication friction. The marketing team was supported with comprehensive dashboard telemetry to iterate fast, eliminating speculative visual campaigns.
                  </p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap gap-2 items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {selectedStudy.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-medium tracking-wide text-slate-400 bg-white/5 px-3 py-1 rounded-md border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <button
                  onClick={() => setSelectedStudy(null)}
                  className="px-5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-bold tracking-wide border border-white/5 active:scale-[0.98] transition-all cursor-pointer focus:outline-none focus:ring-1 focus:ring-cyan-400"
                >
                  Close Analysis
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

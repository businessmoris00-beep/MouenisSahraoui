import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SERVICES } from "../data";
import { Icon } from "./Icon";

export function Services() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      id="services"
      className="relative py-24 md:py-32 bg-[#0A0E17]/60 border-t border-white/5"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2 block font-mono">
            How I Help You Grow
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Comprehensive Strategic Advisory
          </h2>
          <p className="text-slate-400 text-base md:text-lg">
            High-impact services that align organizational objectives with actionable digital acquisition systems and strict corporate governance.
          </p>
        </div>

        {/* Services Grid with Layout Animation */}
        <motion.div
          layout="position"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map((service) => {
            const isExpanded = expandedId === service.id;
            return (
              <motion.div
                layout
                key={service.id}
                variants={cardVariants}
                className={`glass-panel p-6 rounded-2xl border border-white/5 shadow-xl hover:border-cyan-500/20 hover:shadow-cyan-500/5 transition-all duration-300 flex flex-col justify-between group ${
                  isExpanded ? "ring-1 ring-cyan-500/30 md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div>
                  {/* Service Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center text-white shadow-md shadow-cyan-500/10 group-hover:scale-110 transition-all duration-300">
                      <Icon name={service.iconName} size={22} />
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-white leading-snug group-hover:text-cyan-300 transition-colors">
                      {service.name}
                    </h3>
                  </div>

                  {/* Primary Description */}
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Feature Bullets (Visible by default) */}
                  <div className="mb-6">
                    <h4 className="text-[11px] font-mono font-bold tracking-wider text-slate-400 uppercase mb-3">
                      Included Workflows:
                    </h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                          <span className="leading-normal">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Inline Expanded Deep-Dive Details */}
                  <AnimatePresence mode="popLayout">
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden border-t border-white/5 pt-6 mt-6"
                      >
                        <h4 className="text-xs font-mono font-bold tracking-wider text-cyan-400 uppercase mb-2">
                          Operational Philosophy:
                        </h4>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          {service.longDescription}
                        </p>
                        
                        <div className="mt-4 flex flex-wrap gap-2">
                          <span className="text-[10px] font-mono bg-white/5 text-slate-300 px-2 py-0.5 rounded border border-white/5">
                            Tailored Milestones
                          </span>
                          <span className="text-[10px] font-mono bg-white/5 text-slate-300 px-2 py-0.5 rounded border border-white/5">
                            Monthly KPI Auditing
                          </span>
                          <span className="text-[10px] font-mono bg-white/5 text-slate-300 px-2 py-0.5 rounded border border-white/5">
                            PMP Project Alignment
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Learn More Toggle CTA */}
                <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center">
                  <button
                    onClick={() => toggleExpand(service.id)}
                    aria-expanded={isExpanded}
                    className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1 cursor-pointer group/btn focus:outline-none focus:ring-1 focus:ring-cyan-400 px-2 py-1 rounded"
                  >
                    {isExpanded ? "Show less" : "Deep dive analysis"}
                    <Icon
                      name={isExpanded ? "ChevronUp" : "ChevronDown"}
                      size={14}
                      className="group-hover/btn:translate-y-0.5 transition-transform"
                    />
                  </button>

                  <a
                    href="#contact"
                    className="text-[11px] font-mono tracking-wide text-slate-500 hover:text-white transition-all flex items-center gap-1 group/contact"
                  >
                    Inquire
                    <Icon name="ArrowUpRight" size={10} className="text-slate-600 group-hover/contact:text-cyan-400 transition-colors" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

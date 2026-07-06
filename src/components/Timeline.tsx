import { motion } from "motion/react";
import { TIMELINE } from "../data";
import { Icon } from "./Icon";

export function Timeline() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const lineVariants = {
    hidden: { height: 0 },
    visible: {
      height: "100%",
      transition: {
        duration: 1.5,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section
      id="timeline"
      className="relative py-24 md:py-32 bg-[#0A0E17] overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 md:mb-28">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2 block font-mono">
            Professional Proof
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Academic & Professional Journey
          </h2>
          <p className="text-slate-400 text-base md:text-lg">
            A chronological timeline of qualifications, certified specializations, and gold-standard credentials.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line: Blue to Cyan Gradient */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[3px] -translate-x-1/2 z-0 hidden sm:block">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={lineVariants}
              className="w-full h-full bg-gradient-to-b from-blue-500 via-cyan-400 to-emerald-400 rounded-full origin-top"
            />
          </div>

          {/* Simple Mobile Vertical line (always left aligned) */}
          <div className="absolute left-4 top-0 bottom-0 w-[3px] -translate-x-1/2 z-0 sm:hidden">
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="w-full h-full bg-gradient-to-b from-blue-500 via-cyan-400 to-emerald-400 rounded-full origin-top"
            />
          </div>

          {/* Timeline Items */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-12 md:space-y-16"
          >
            {TIMELINE.map((entry, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center justify-between ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Node Dot */}
                  <div className="absolute left-4 md:left-1/2 top-1.5 sm:top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
                      className="w-6 h-6 rounded-full bg-[#0A0E17] border-4 border-cyan-400 flex items-center justify-center shadow-lg shadow-cyan-500/20"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping absolute" />
                    </motion.div>
                  </div>

                  {/* Spacer Column for Desktop Balance */}
                  <div className="hidden sm:block w-[45%]" />

                  {/* Content Column (alternating on desktop, aligned left on mobile/sm) */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="w-full sm:w-[45%] pl-10 sm:pl-0"
                  >
                    <div className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-cyan-500/10 shadow-lg relative group transition-colors hover:bg-white/5">
                      {/* Floating Indicator */}
                      <span className="absolute -top-3.5 left-6 sm:left-auto sm:right-6 px-3 py-1 rounded-full bg-[#0F172A] border border-white/10 text-[10px] font-mono font-bold tracking-widest text-cyan-400 uppercase shadow-md">
                        {entry.year}
                      </span>

                      {/* Header with Icon Mapping */}
                      <div className="flex items-center gap-3 mb-4 mt-1">
                        <div className="w-10 h-10 rounded-lg bg-cyan-950/40 border border-cyan-500/10 flex items-center justify-center text-cyan-400">
                          <Icon name={entry.iconName} size={18} />
                        </div>
                        <div>
                          <h3 className="text-base md:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors leading-tight">
                            {entry.title}
                          </h3>
                          <p className="text-xs font-semibold text-slate-400 mt-0.5">
                            {entry.issuer}
                          </p>
                        </div>
                      </div>

                      <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-normal">
                        {entry.description}
                      </p>

                      {/* Micro-Verification Pill for PMP / Elite status */}
                      {entry.title.includes("PMP") && (
                        <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                          <span className="text-[9px] font-mono font-bold tracking-wide text-emerald-400 uppercase bg-emerald-950/30 px-2 py-0.5 rounded border border-emerald-500/20 inline-flex items-center gap-1">
                            <span className="w-1 h-1 rounded-full bg-emerald-400" />
                            Active & Verified
                          </span>
                          <span className="text-[10px] font-mono text-slate-500 hover:text-slate-300 transition-colors cursor-pointer flex items-center gap-1">
                            Verify PMI Credentials
                            <Icon name="ArrowUpRight" size={10} />
                          </span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

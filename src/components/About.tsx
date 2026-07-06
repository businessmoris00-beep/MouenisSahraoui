import { motion } from "motion/react";
import { PERSONAL_INFO } from "../data";
import { Icon } from "./Icon";

export function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const fadeUpVariants = {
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
      id="about"
      className="relative py-24 md:py-32 bg-[#0A0E17]/50 border-t border-white/5 overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-30" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[350px] h-[350px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          {/* Left Column: Premium Interactive Mockup / Visual Chart */}
          <motion.div
            variants={fadeUpVariants}
            className="lg:col-span-5 flex flex-col justify-center items-center"
          >
            <div className="relative w-full max-w-md aspect-square glass-panel rounded-3xl p-6 shadow-2xl flex flex-col justify-between overflow-hidden border border-white/10 group">
              {/* Corner cyan gradient accent */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-gradient-primary rounded-full blur-2xl opacity-45 group-hover:opacity-65 transition-opacity" />

              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                </div>
                <span className="text-[10px] font-mono text-slate-400 tracking-widest uppercase">
                  pmo_analytics_core
                </span>
              </div>

              {/* Strategy Venn Diagram Vector/CSS Representation */}
              <div className="my-8 flex justify-center items-center relative h-48 select-none">
                {/* Strategy Circle */}
                <div className="absolute w-32 h-32 rounded-full border border-cyan-400/40 bg-cyan-500/5 flex flex-col items-center justify-center -translate-x-10 -translate-y-4 hover:bg-cyan-500/10 transition-colors">
                  <Icon name="Target" size={18} className="text-cyan-400 mb-1" />
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-cyan-300">Strategy</span>
                </div>
                
                {/* Structure Circle */}
                <div className="absolute w-32 h-32 rounded-full border border-blue-400/40 bg-blue-500/5 flex flex-col items-center justify-center translate-x-10 -translate-y-4 hover:bg-blue-500/10 transition-colors">
                  <Icon name="Layers" size={18} className="text-blue-400 mb-1" />
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-blue-300">Structure</span>
                </div>

                {/* Scale Circle */}
                <div className="absolute w-32 h-32 rounded-full border border-emerald-400/40 bg-emerald-500/5 flex flex-col items-center justify-center translate-y-12 hover:bg-emerald-500/10 transition-colors">
                  <Icon name="TrendingUp" size={18} className="text-emerald-400 mb-1" />
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-emerald-300">Scale</span>
                </div>

                {/* Center Core */}
                <div className="absolute w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center shadow-lg shadow-cyan-500/30 z-10 animate-float">
                  <span className="text-[10px] font-extrabold text-white">MBA</span>
                </div>
              </div>

              {/* Card Footer / Live Stats Panel */}
              <div className="bg-[#0e1626]/60 rounded-xl p-3 border border-white/5 flex justify-between items-center mt-auto">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-xs font-medium text-slate-300">PMP Executable Engine</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/20">
                  OPTIMAL (100%)
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Title, Subtitle, Narrative, Stats */}
          <motion.div
            variants={fadeUpVariants}
            className="lg:col-span-7 flex flex-col"
          >
            {/* Header section */}
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2 font-mono">
              The Professional
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight mb-6">
              The Intersection of Strategy, Structure, and Scale
            </h2>

            {/* Narrative bio */}
            <div className="space-y-4 text-slate-300 text-base md:text-lg leading-relaxed mb-8">
              <p>
                I bridge the gap between visionary marketing and rigorous project execution. Holding an{" "}
                <span className="text-white font-semibold">MBA</span>, a{" "}
                <span className="text-white font-semibold">Master’s in Marketing</span>, and a{" "}
                <span className="text-white font-semibold">PMP® certification</span>, I help businesses navigate complex markets, optimize their digital presence, and build sustainable growth engines.
              </p>
              <p>
                With a foundational background in <span className="text-white font-semibold">International Trade</span>, I bring a global perspective to local challenges, ensuring your business is not just competing, but leading.
              </p>
              <p>
                I help startups, entrepreneurs, and growing businesses improve their marketing strategies, optimize business performance, manage projects efficiently, and make data-driven decisions.
              </p>
              <p>
                I work with clients internationally in Arabic, French, and English.
              </p>
              <p className="text-base text-slate-400">
                Strategic vision is useless without structure. By merging creative brand architecture with strict, metrics-focused project execution, my clients achieve predictable outcomes with zero guesswork.
              </p>
            </div>

            {/* Languages Panel */}
            <div className="mb-10 p-5 rounded-2xl bg-white/[0.03] border border-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl pointer-events-none" />
              <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3.5 font-mono flex items-center gap-2">
                <Icon name="Globe" size={13} className="text-cyan-400" />
                Linguistic Fluency
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                {PERSONAL_INFO.languages.map((lang, index) => (
                  <div key={index} className="flex flex-col gap-1 bg-[#0e1626]/40 p-3 rounded-xl border border-white/5 hover:border-cyan-500/10 transition-colors">
                    <span className="text-sm font-semibold text-white">{lang.name}</span>
                    <span className="text-[10px] text-slate-400 font-medium font-mono">{lang.level}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed italic border-t border-white/5 pt-3">
                "{PERSONAL_INFO.languageSentence}"
              </p>
            </div>

            {/* Glass Stat Strip (behaves as 2x2 grid on mobile or 4-columns on desktop) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {PERSONAL_INFO.stats.map((stat, index) => (
                <div
                  key={index}
                  className="glass-panel p-4 rounded-2xl border border-white/5 shadow-md flex flex-col items-center text-center justify-center hover:bg-white/5 transition-colors"
                >
                  <span className="text-2xl md:text-3xl font-extrabold text-gradient mb-1">
                    {stat.value}
                  </span>
                  <span className="text-[11px] font-medium text-slate-400 tracking-wide uppercase leading-tight">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

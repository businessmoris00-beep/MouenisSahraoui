import { motion } from "motion/react";
import { SKILLS } from "../data";
import { Icon } from "./Icon";

export function Skills() {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      id="skills"
      className="relative py-24 md:py-32 bg-[#0A0E17]"
    >
      {/* Visual background accents */}
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2 block font-mono">
            Core Competencies
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Engineered for Growth & Structure
          </h2>
          <p className="text-slate-400 text-base md:text-lg">
            Elite professional capabilities blending high-level commercial acumen with robust administrative management and cross-border logistical agility.
          </p>
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SKILLS.map((skill, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass-panel p-6 rounded-2xl border border-white/5 shadow-lg flex flex-col justify-between glass-panel-hover"
            >
              <div>
                {/* Header: Icon & Category */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-cyan-950/30 border border-cyan-500/10 flex items-center justify-center text-cyan-400">
                    <Icon name={skill.iconName} size={22} />
                  </div>
                  <span className="text-[10px] font-mono font-semibold tracking-wider text-slate-400 uppercase bg-white/5 px-2.5 py-1 rounded-md">
                    {skill.category}
                  </span>
                </div>

                {/* Body Content */}
                <h3 className="text-lg font-bold text-white mb-2 leading-tight">
                  {skill.name}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">
                  {skill.description}
                </p>
              </div>

              {/* Proficiency indicator: Premium thin progress line */}
              <div className="space-y-2 mt-auto">
                <div className="flex justify-between items-center text-[11px] font-medium text-slate-400">
                  <span className="tracking-wide uppercase font-semibold text-[10px]">Command Level</span>
                  <span className="font-mono text-cyan-400">{skill.progress}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    className="h-full bg-gradient-primary rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

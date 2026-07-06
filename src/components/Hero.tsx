import React from "react";
import { motion } from "motion/react";
import { PERSONAL_INFO } from "../data";
import { Icon } from "./Icon";
import profilePhoto from "../assets/images/profile_photo_1783345091450.jpg";

export function Hero() {
  const handleScrollTo = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1], // Apple ease-out
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A0E17] pt-28 pb-16 px-6"
    >
      {/* Background Grids and Orbs */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-[0.03]" />
        
        {/* Glow Orb Left/Center */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-cyan-500/10 blur-[120px] animate-pulse-slow pointer-events-none" />
        
        {/* Glow Orb Right/Lower */}
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-blue-500/10 blur-[100px] animate-pulse-slower pointer-events-none" />
      </div>

      {/* Main Content Card */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          {/* Left Column (Text Content) */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Eyebrow Pill */}
            <motion.div variants={itemVariants} className="mb-6 flex flex-col items-center lg:items-start gap-3">
              <span className="glass-pill px-4 py-1.5 rounded-full text-xs font-semibold text-cyan-300 tracking-wider uppercase inline-flex items-center gap-1.5 shadow-lg shadow-cyan-950/20 animate-fade-in">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                {PERSONAL_INFO.role}
              </span>
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest font-mono inline-flex items-center gap-1.5 bg-slate-900/30 px-3 py-1 rounded-full border border-white/5 shadow-sm">
                <Icon name="Globe" size={12} className="text-cyan-400" />
                Available for Remote Work Worldwide
              </span>
            </motion.div>

            {/* Headline Name */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white tracking-tight leading-none mb-6 drop-shadow-xl select-none"
            >
              {PERSONAL_INFO.name}
            </motion.h1>

            {/* Subheadline (Value Prop) */}
            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl text-slate-300 max-w-2xl font-medium leading-relaxed mb-8"
            >
              Elevate Your Strategy. Accelerate Your Growth.
              <span className="block mt-2 text-sm sm:text-base text-slate-400 font-normal">
                High-impact marketing strategy, digital transformation, and operational excellence driven by an MBA and PMP® certified expert.
              </span>
            </motion.p>

            {/* Credential Badges Row */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap justify-center lg:justify-start gap-2.5 max-w-2xl mb-10"
            >
              {PERSONAL_INFO.credentials.map((cred, i) => (
                <span
                  key={i}
                  className="glass-pill px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-300 tracking-wide border border-white/5 shadow-sm hover:border-white/10 hover:bg-white/5 transition-all duration-300"
                >
                  {cred}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center w-full max-w-md"
            >
              <a
                href="#portfolio"
                onClick={(e) => handleScrollTo(e, "#portfolio")}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-primary text-white text-sm font-bold tracking-wide shadow-xl shadow-cyan-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-center flex items-center justify-center gap-2 group focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                View Case Studies
                <Icon name="ArrowUpRight" size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, "#contact")}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/30 text-white text-sm font-bold tracking-wide hover:bg-white/10 active:scale-[0.98] transition-all duration-200 text-center flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                Get in Touch
              </a>
            </motion.div>
          </div>

          {/* Right Column (Profile Photo) */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 flex flex-col justify-center items-center w-full"
          >
            <div className="relative group animate-float">
              {/* Soft blue glow behind the photo */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-2xl opacity-40 group-hover:opacity-65 transition duration-1000 group-hover:duration-200 animate-pulse-slow" />
              
              {/* Premium gradient border / Glassmorphism frame */}
              <div className="relative p-2 rounded-full bg-gradient-to-br from-cyan-500/40 via-white/5 to-blue-500/40 backdrop-blur-md border border-white/10 shadow-2xl shadow-cyan-500/20">
                {/* Inner circular image wrapper with clean glass overlay */}
                <div className="w-64 h-64 sm:w-80 sm:h-80 xl:w-96 xl:h-96 rounded-full overflow-hidden border-2 border-cyan-400/40 relative bg-slate-950/40">
                  <img
                    src={profilePhoto}
                    alt="Mouenis Sahraoui"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center scale-[1.02] hover:scale-105 transition-transform duration-700"
                  />
                  {/* Subtle glass overlay on bottom of image for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
              
              {/* Small floating credentials badge on top-left */}
              <div className="absolute -top-3 -left-3 w-12 h-12 rounded-full bg-[#0a0e17]/90 backdrop-blur-md border border-cyan-400/30 flex items-center justify-center shadow-lg shadow-cyan-950/50">
                <Icon name="Award" size={20} className="text-cyan-300" />
              </div>
              
              {/* Small floating credentials badge on bottom-right */}
              <div className="absolute -bottom-2 -right-2 w-14 h-14 rounded-full bg-[#0a0e17]/90 backdrop-blur-md border border-blue-400/30 flex items-center justify-center shadow-lg shadow-blue-950/50">
                <Icon name="Bookmark" size={20} className="text-blue-300" />
              </div>
            </div>

            {/* Professional Badges Section */}
            <div className="flex flex-wrap justify-center gap-2 mt-6 relative z-10 max-w-sm">
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-cyan-950/30 border border-cyan-500/20 text-xs font-semibold text-cyan-200 backdrop-blur-md shadow-lg shadow-cyan-950/20 hover:border-cyan-400/30 transition-all duration-300">
                <span className="text-cyan-400 font-bold">✓</span> Available Worldwide
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-cyan-950/30 border border-cyan-500/20 text-xs font-semibold text-cyan-200 backdrop-blur-md shadow-lg shadow-cyan-950/20 hover:border-cyan-400/30 transition-all duration-300">
                <span className="text-cyan-400 font-bold">✓</span> Remote Consulting
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-cyan-950/30 border border-cyan-500/20 text-xs font-semibold text-cyan-200 backdrop-blur-md shadow-lg shadow-cyan-950/20 hover:border-cyan-400/30 transition-all duration-300">
                <span className="text-cyan-400 font-bold">✓</span> Freelance
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bouncing Chevron Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
        <button
          onClick={(e) => handleScrollTo(e, "#about")}
          aria-label="Scroll to About Section"
          className="w-10 h-10 rounded-full glass-pill border border-white/5 text-slate-400 hover:text-white flex items-center justify-center hover:scale-110 active:scale-90 transition-all cursor-pointer animate-float focus:outline-none focus:ring-2 focus:ring-cyan-400"
        >
          <Icon name="ChevronDown" size={18} />
        </button>
      </div>
    </section>
  );
}

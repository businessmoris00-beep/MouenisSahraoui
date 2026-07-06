import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PERSONAL_INFO } from "../data";
import { Icon } from "./Icon";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Simple verification
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage("Please complete all required fields (Name, Email, Message).");
      setStatus("error");
      return;
    }

    if (!formData.email.includes("@")) {
      setErrorMessage("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    // Set loading
    setStatus("loading");
    setErrorMessage("");

    // Simulate elite network request
    setTimeout(() => {
      setStatus("success");
      setFormData({
        name: "",
        email: "",
        company: "",
        message: ""
      });
    }, 1800);
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 bg-[#0A0E17]/50 border-t border-white/5"
    >
      {/* Background radial glow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Let's Connect Prompt & Details */}
          <div className="lg:col-span-5 flex flex-col">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2 font-mono">
              Get in Touch
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6">
              Let's Connect
            </h2>
            <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-10 max-w-md">
              Ready to scale your business? Let’s build a data-driven strategy that delivers predictable, sustainable growth.
            </p>

            {/* Direct Details Strip */}
            <div className="space-y-6">
              {/* Availability Status Card */}
              <div className="glass-panel p-4 rounded-xl border border-white/5 flex items-center gap-3.5 max-w-sm hover:bg-white/5 transition-colors">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0 ml-1" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono tracking-wider uppercase text-slate-500 font-bold">
                    Schedule Status
                  </span>
                  <span className="text-xs text-slate-300 font-medium">
                    {PERSONAL_INFO.availability}
                  </span>
                </div>
              </div>

              {/* Inquiry Email Link */}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-4 group focus:outline-none max-w-sm py-1 rounded"
              >
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/5 text-slate-400 group-hover:text-cyan-400 group-hover:border-cyan-500/20 group-hover:bg-cyan-950/20 flex items-center justify-center transition-all shrink-0">
                  <Icon name="Mail" size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono tracking-wider uppercase text-slate-500 font-bold group-hover:text-slate-400 transition-colors">
                    Direct Inquiry
                  </span>
                  <span className="text-sm text-slate-300 font-semibold group-hover:text-white transition-colors">
                    {PERSONAL_INFO.email}
                  </span>
                </div>
              </a>

              {/* LinkedIn Link */}
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group focus:outline-none max-w-sm py-1 rounded"
              >
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/5 text-slate-400 group-hover:text-cyan-400 group-hover:border-cyan-500/20 group-hover:bg-cyan-950/20 flex items-center justify-center transition-all shrink-0">
                  <Icon name="Linkedin" size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono tracking-wider uppercase text-slate-500 font-bold group-hover:text-slate-400 transition-colors">
                    Professional Network
                  </span>
                  <span className="text-sm text-slate-300 font-semibold group-hover:text-white transition-colors">
                    linkedin.com/in/mouenis-sahraoui
                  </span>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-start gap-4 py-1">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/5 text-slate-400 flex items-center justify-center shrink-0 mt-0.5">
                   <Icon name="MapPin" size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono tracking-wider uppercase text-slate-500 font-bold mb-1">
                    Headquarters
                  </span>
                  <div className="space-y-1.5">
                    {PERSONAL_INFO.headquarters.map((hq, index) => (
                      <div key={index} className="flex items-center gap-1.5 text-sm text-slate-300 font-semibold">
                        <span>{hq.city}, {hq.country}</span>
                        <span className="text-base select-none">{hq.flag}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Languages */}
              <div className="flex items-start gap-4 py-1 border-t border-white/5 pt-5 mt-5">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/5 text-slate-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon name="Globe" size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono tracking-wider uppercase text-slate-500 font-bold mb-2">
                    Linguistic Capabilities
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-200 font-semibold hover:border-cyan-500/20 hover:bg-cyan-950/10 transition-all duration-300">
                      <span className="text-sm">🇩🇿</span> Arabic
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-200 font-semibold hover:border-cyan-500/20 hover:bg-cyan-950/10 transition-all duration-300">
                      <span className="text-sm">🇫🇷</span> French
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-200 font-semibold hover:border-cyan-500/20 hover:bg-cyan-950/10 transition-all duration-300">
                      <span className="text-sm">🇬🇧</span> English
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 w-full">
            <div className="glass-panel p-6 md:p-8 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
              <h3 className="text-xl font-bold text-white mb-6">
                Send a Message / Project Brief
              </h3>

              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name field */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase">
                      Name <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:bg-white/[0.08] transition-all text-sm font-medium focus:ring-1 focus:ring-cyan-400"
                      disabled={status === "loading"}
                      required
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase">
                      Email Address <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:bg-white/[0.08] transition-all text-sm font-medium focus:ring-1 focus:ring-cyan-400"
                      disabled={status === "loading"}
                      required
                    />
                  </div>
                </div>

                {/* Company field */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="company" className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="e.g. Acme Corporation"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:bg-white/[0.08] transition-all text-sm font-medium focus:ring-1 focus:ring-cyan-400"
                    disabled={status === "loading"}
                  />
                </div>

                {/* Message field */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase">
                    Message / Project Overview <span className="text-cyan-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Describe your current bottlenecks or expansion objective..."
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:bg-white/[0.08] transition-all text-sm font-medium resize-none focus:ring-1 focus:ring-cyan-400 scrollbar-thin"
                    disabled={status === "loading"}
                    required
                  />
                </div>

                {/* Error Banner */}
                <AnimatePresence>
                  {status === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-red-950/40 border border-red-500/20 rounded-xl p-3 text-xs text-red-300 font-medium flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                      {errorMessage}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Success Panel overlaying inside container */}
                <AnimatePresence>
                  {status === "success" && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className="absolute inset-0 bg-[#0A0E17]/95 backdrop-blur-sm p-6 md:p-8 flex flex-col items-center justify-center text-center z-10"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className="w-14 h-14 rounded-full bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4 shadow-lg shadow-emerald-500/10"
                      >
                        <Icon name="Check" size={24} />
                      </motion.div>
                      
                      <h4 className="text-xl font-bold text-white mb-2">
                        Message Received Successfully
                      </h4>
                      <p className="text-xs md:text-sm text-slate-300 max-w-sm leading-relaxed mb-6">
                        Thank you for reaching out. Mouenis Sahraoui will analyze your project overview and respond within 24 business hours.
                      </p>
                      
                      <button
                        type="button"
                        onClick={() => setStatus("idle")}
                        className="px-6 py-2 rounded-xl bg-white/5 border border-white/5 hover:border-cyan-500/20 text-xs font-semibold text-white transition-all cursor-pointer focus:outline-none focus:ring-1 focus:ring-cyan-400"
                      >
                        Send another brief
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full py-4 rounded-xl bg-gradient-primary text-white text-sm font-bold tracking-wide shadow-xl shadow-cyan-500/15 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 text-center flex items-center justify-center gap-2 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400 disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? (
                    <>
                      <Icon name="Loader2" size={16} className="animate-spin" />
                      Auditing Credentials...
                    </>
                  ) : (
                    <>
                      Book Your Strategy Call
                      <Icon name="ArrowUpRight" size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

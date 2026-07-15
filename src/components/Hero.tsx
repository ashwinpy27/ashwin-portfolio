"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, ArrowUpRight, Terminal, Brain, ChevronRight } from "lucide-react";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Side Info */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Tag / Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border-white/5 mb-6 shadow-[0_2px_15px_rgba(6,182,212,0.05)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan"></span>
            </span>
            <span className="text-xs font-mono tracking-wider text-accent-cyan uppercase">
              Actively Seeking Internships
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl xl:text-7xl font-display font-black tracking-tight text-white mb-4 uppercase"
          >
            Ashwin <span className="text-gradient-cyan-blue">Ravichandran</span>
          </motion.h1>

          {/* Undergrad Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-2 mb-6"
          >
            <Brain className="w-6 h-6 text-accent-violet stroke-[1.5]" />
            <h2 className="text-lg md:text-2xl font-mono text-gray-300 font-medium tracking-wide">
              AI & Machine Learning Undergraduate
            </h2>
          </motion.div>

          {/* Tagline based on Resume Objective */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-400 text-base md:text-lg leading-relaxed max-w-xl mb-10 font-sans"
          >
            Seeking an internship or entry-level opportunity in Machine Learning or Data Science to apply and grow these skills on real-world problems.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 mb-10"
          >
            <button
              onClick={() => scrollToSection("projects")}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-blue text-black font-semibold text-sm tracking-wide flex items-center gap-2 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all cursor-pointer group"
            >
              View Projects
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Downloader for Resume - placeholder link to self or GitHub */}
            <a
              href="https://github.com/ashwinpy27"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg border border-white/10 hover:border-accent-cyan/30 bg-white/[0.02] text-white hover:text-accent-cyan font-semibold text-sm tracking-wide flex items-center gap-2 transition-all"
            >
              Download Resume
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex items-center gap-4"
          >
            <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Connect:</span>
            <a
              href="https://github.com/ashwinpy27"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg glass-panel flex items-center justify-center text-gray-400 hover:text-white hover:border-accent-cyan/30 transition-all"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/ashwin-ravichandran-0809a4382"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg glass-panel flex items-center justify-center text-gray-400 hover:text-white hover:border-accent-cyan/30 transition-all"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </motion.div>

        </div>

        {/* Right Side - Interactive AI Mockup Terminal */}
        <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-[440px] glass-panel border-white/5 rounded-xl shadow-2xl p-6 overflow-hidden flex flex-col font-mono text-xs text-gray-400 relative hover:border-accent-cyan/20 transition-all duration-500 group"
          >
            {/* Soft Glow */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent-cyan/10 rounded-full blur-3xl pointer-events-none group-hover:bg-accent-cyan/15 transition-all duration-500" />
            
            {/* Window header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/60" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <span className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <div className="flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest font-mono">
                <Terminal className="w-3.5 h-3.5 text-accent-cyan" />
                model_train.py
              </div>
            </div>

            {/* Code / Logs Output */}
            <div className="flex flex-col gap-2.5 leading-relaxed text-gray-300">
              <p className="text-gray-500">&gt;&gt;&gt; import torch</p>
              <p className="text-gray-500">&gt;&gt;&gt; from sklearn.ensemble import RandomForestClassifier</p>
              <p className="text-gray-500">&gt;&gt;&gt; model = RandomForestClassifier(n_estimators=100)</p>
              
              <div className="text-accent-cyan mt-1 flex items-center gap-2">
                <span>[INFO] Loading training dataset...</span>
              </div>
              
              <p className="text-gray-400">
                Found dataset: <span className="text-accent-violet">titanic_survival.csv</span> (891 samples)
              </p>
              
              <div className="w-full bg-white/5 h-2.5 rounded-full overflow-hidden mt-1 relative">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "83.24%" }}
                  transition={{ duration: 2, delay: 0.8, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-accent-cyan to-accent-blue"
                />
              </div>

              <div className="flex justify-between text-[10px] text-gray-500 mt-0.5">
                <span>Evaluating Epochs</span>
                <span>Accuracy: 83.24%</span>
              </div>

              <div className="border-t border-white/5 my-2 pt-2">
                <p className="text-accent-cyan flex items-center gap-1 font-bold">
                  <Brain className="w-3.5 h-3.5" /> Model trained successfully!
                </p>
                <div className="grid grid-cols-2 gap-2 mt-2 text-[10px] text-gray-400">
                  <div className="glass-panel p-2 rounded border-white/5">
                    <p className="text-gray-500 uppercase text-[8px]">Best Model</p>
                    <p className="text-white font-semibold">DecisionTree</p>
                  </div>
                  <div className="glass-panel p-2 rounded border-white/5">
                    <p className="text-gray-500 uppercase text-[8px]">Accuracy</p>
                    <p className="text-accent-cyan font-bold">83.24%</p>
                  </div>
                </div>
              </div>
              
              <p className="text-gray-500 animate-pulse mt-1">&gt; _</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Cpu, Terminal, Shield, CheckCircle } from "lucide-react";

const languages = [
  { name: "Python", type: "Core AI/ML", glow: "from-accent-cyan to-accent-blue" },
  { name: "MATLAB", type: "Numerical Analysis", glow: "from-accent-blue to-accent-violet" },
  { name: "C++", type: "Low-level Systems", glow: "from-accent-violet to-accent-cyan" },
  { name: "C", type: "Systems Foundation", glow: "from-accent-cyan to-accent-blue" },
  { name: "SQL", type: "Data Management", glow: "from-accent-blue to-accent-violet" },
  { name: "Linux", type: "OS & Dev Environment", glow: "from-accent-violet to-accent-cyan" }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/5 mb-4"
          >
            <Cpu className="w-3.5 h-3.5 text-accent-cyan" />
            <span className="text-[10px] font-mono tracking-widest text-accent-cyan uppercase">Tech Stack</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-black uppercase tracking-tight text-white"
          >
            Technical <span className="text-gradient-cyan-blue">Skills</span>
          </motion.h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-cyan to-accent-blue mt-4 rounded-full" />
        </div>

        {/* Skills Board */}
        <div className="glass-card rounded-xl p-8 md:p-12 relative overflow-hidden">
          
          {/* Subtle background graphics */}
          <div className="absolute right-0 bottom-0 w-64 h-64 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex items-center gap-2.5 mb-8 border-b border-white/5 pb-4">
            <Terminal className="w-5 h-5 text-accent-cyan" />
            <h3 className="text-lg font-display font-bold uppercase tracking-tight text-white">
              Programming Languages & Environments
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {languages.map((lang, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -3 }}
                className="relative group cursor-pointer"
              >
                {/* Glowing border outline on hover */}
                <div className={`absolute inset-0 rounded-lg bg-gradient-to-tr ${lang.glow} opacity-0 group-hover:opacity-15 transition-opacity blur-[4px]`} />

                <div className="relative glass-panel rounded-lg p-5 border-white/5 hover:border-white/10 transition-all flex items-center justify-between">
                  <div>
                    <h4 className="font-mono text-sm md:text-base font-bold text-white group-hover:text-accent-cyan transition-colors">
                      {lang.name}
                    </h4>
                    <p className="text-[10px] font-mono text-gray-500 mt-1 uppercase tracking-wider">
                      {lang.type}
                    </p>
                  </div>
                  <div className="w-6 h-6 rounded-full bg-white/[0.02] border border-white/5 flex items-center justify-center shrink-0 group-hover:border-accent-cyan/20">
                    <CheckCircle className="w-3.5 h-3.5 text-accent-cyan/40 group-hover:text-accent-cyan transition-colors" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Award, Trophy, Sparkles, Terminal } from "lucide-react";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/5 mb-4"
          >
            <Trophy className="w-3.5 h-3.5 text-accent-cyan" />
            <span className="text-[10px] font-mono tracking-widest text-accent-cyan uppercase">Honors & Activities</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-black uppercase tracking-tight text-white"
          >
            Key <span className="text-gradient-cyan-blue">Achievements</span>
          </motion.h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-cyan to-accent-blue mt-4 rounded-full" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          
          {/* Card 1: 1st Place */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-xl p-8 relative overflow-hidden flex flex-col justify-between group hover:scale-[1.01] transition-all"
          >
            <div className="absolute -right-16 -top-16 w-32 h-32 bg-accent-cyan/5 rounded-full blur-2xl pointer-events-none group-hover:bg-accent-cyan/10 transition-colors" />

            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center text-accent-cyan shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                  <Trophy className="w-6 h-6 stroke-[2]" />
                </div>
                <span className="text-[10px] font-mono font-bold text-accent-cyan px-2.5 py-1 rounded bg-accent-cyan/10 border border-accent-cyan/10">
                  Competition Winner
                </span>
              </div>

              <h3 className="text-lg md:text-xl font-display font-bold text-white group-hover:text-accent-cyan transition-colors mb-2 uppercase">
                1st Place (Team)
              </h3>
              <p className="text-sm font-mono text-gray-400 mb-4">
                Inter-College MATLAB Coding Competition
              </p>
              <p className="text-xs md:text-sm text-gray-500 font-sans leading-relaxed">
                Competed and achieved top rank alongside teammate, showcasing strong programming and mathematical models implementation using MATLAB tools.
              </p>
            </div>

            <div className="border-t border-white/5 pt-6 mt-6 flex justify-between items-center">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Cash Reward</span>
              <span className="text-xl font-mono font-bold text-gradient-cyan-blue">
                ₹3,000
              </span>
            </div>
          </motion.div>

          {/* Card 2: Hackathons */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-xl p-8 relative overflow-hidden flex flex-col justify-between group hover:scale-[1.01] transition-all"
          >
            <div className="absolute -right-16 -top-16 w-32 h-32 bg-accent-violet/5 rounded-full blur-2xl pointer-events-none group-hover:bg-accent-violet/10 transition-colors" />

            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-lg bg-accent-violet/10 border border-accent-violet/20 flex items-center justify-center text-accent-violet shadow-[0_0_15px_rgba(139,92,246,0.1)]">
                  <Sparkles className="w-6 h-6 stroke-[2]" />
                </div>
                <span className="text-[10px] font-mono font-bold text-accent-violet px-2.5 py-1 rounded bg-accent-violet/10 border border-accent-violet/10">
                  Active Participant
                </span>
              </div>

              <h3 className="text-lg md:text-xl font-display font-bold text-white group-hover:text-accent-violet transition-colors mb-2 uppercase">
                Hackathons & Technical Festivals
              </h3>
              <p className="text-sm font-mono text-gray-400 mb-4">
                National-Level Competitions
              </p>
              <p className="text-xs md:text-sm text-gray-500 font-sans leading-relaxed">
                Active participant in various national-level hackathons and technical fest events, collaborating with developers to design and deploy software models within short hack periods.
              </p>
            </div>

            <div className="border-t border-white/5 pt-6 mt-6 flex justify-between items-center">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Events type</span>
              <span className="text-xs font-mono font-bold text-gray-300">
                National Level
              </span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

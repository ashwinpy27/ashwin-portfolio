"use client";

import { motion } from "framer-motion";
import { Award, ShieldAlert, Sparkles, BookOpen } from "lucide-react";

interface Certification {
  name: string;
  issuer: string;
  badgeType: "primary" | "secondary" | "accent";
}

const certificationsData: Certification[] = [
  {
    name: "Python with Data Science",
    issuer: "National Skill Development Corporation (NSDC)",
    badgeType: "primary"
  },
  {
    name: "MATLAB Onramp",
    issuer: "MathWorks Training Services",
    badgeType: "secondary"
  },
  {
    name: "C Programming Basics",
    issuer: "Simplilearn SkillUp",
    badgeType: "accent"
  },
  {
    name: "Artificial Neural Networks (1 Credit Course)",
    issuer: "Academic Curriculum",
    badgeType: "primary"
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6 relative">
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
            <Award className="w-3.5 h-3.5 text-accent-violet" />
            <span className="text-[10px] font-mono tracking-widest text-accent-violet uppercase">Verified Credentials</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-black uppercase tracking-tight text-white"
          >
            Certifications <span className="text-gradient-blue-violet">Acquired</span>
          </motion.h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-blue to-accent-violet mt-4 rounded-full" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-xl p-6 relative overflow-hidden group flex items-start gap-5 hover:scale-[1.01] transition-all"
            >
              {/* Badge visual indicator */}
              <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-gradient-to-b from-accent-cyan to-accent-blue opacity-50 group-hover:opacity-100 transition-opacity" />

              {/* Icon Container */}
              <div className="w-12 h-12 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-center text-accent-cyan group-hover:text-white group-hover:bg-accent-cyan/10 transition-all shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>

              {/* Text Info */}
              <div className="flex-grow">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[8px] font-mono uppercase tracking-widest text-accent-cyan px-2 py-0.5 rounded bg-accent-cyan/10 border border-accent-cyan/10">
                    Verified
                  </span>
                </div>
                <h3 className="text-base md:text-lg font-display font-bold text-white group-hover:text-accent-cyan transition-colors leading-snug">
                  {cert.name}
                </h3>
                <p className="text-xs md:text-sm font-sans text-gray-400 mt-1">
                  {cert.issuer}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

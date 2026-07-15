"use client";

import { motion } from "framer-motion";
import { Globe, Languages as LangIcon } from "lucide-react";

interface Language {
  name: string;
  proficiency: string;
  glow: string;
}

const languagesData: Language[] = [
  { name: "Tamil", proficiency: "Native / Mother Tongue", glow: "from-accent-cyan to-accent-blue" },
  { name: "English", proficiency: "Professional Proficiency", glow: "from-accent-blue to-accent-violet" },
  { name: "Hindi", proficiency: "Read & Write", glow: "from-accent-violet to-accent-cyan" },
  { name: "German", proficiency: "Learning (Elementary)", glow: "from-accent-cyan to-accent-blue" }
];

export default function Languages() {
  return (
    <section id="languages" className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/5 mb-4"
          >
            <Globe className="w-3.5 h-3.5 text-accent-violet" />
            <span className="text-[10px] font-mono tracking-widest text-accent-violet uppercase">Linguistic Skills</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-2xl md:text-4xl font-display font-black uppercase tracking-tight text-white"
          >
            Languages <span className="text-gradient-blue-violet">Known</span>
          </motion.h2>
        </div>

        {/* Languages grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {languagesData.map((lang, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="relative group cursor-default"
            >
              {/* Glow overlay */}
              <div className={`absolute inset-0 rounded-lg bg-gradient-to-tr ${lang.glow} opacity-0 group-hover:opacity-10 transition-opacity blur-[2px]`} />

              <div className="relative glass-panel rounded-lg p-5 border-white/5 hover:border-white/10 transition-all text-center">
                <div className="w-9 h-9 rounded-full bg-white/[0.02] border border-white/5 flex items-center justify-center text-accent-cyan mx-auto mb-3 group-hover:bg-accent-cyan/10 transition-colors">
                  <LangIcon className="w-4 h-4" />
                </div>
                <h3 className="font-mono text-sm font-bold text-white group-hover:text-accent-cyan transition-colors">
                  {lang.name}
                </h3>
                <p className="text-[10px] font-mono text-gray-500 mt-1 uppercase tracking-wider">
                  {lang.proficiency}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

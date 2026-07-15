"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar, BookOpen } from "lucide-react";

interface EducationItem {
  degree: string;
  institution: string;
  location?: string;
  status: string;
  metric: string;
  metricLabel: string;
  details?: string;
}

const educationData: EducationItem[] = [
  {
    degree: "B.E. Computer Science Engineering (AI & ML)",
    institution: "KPR Institute of Engineering and Technology",
    location: "Coimbatore",
    status: "Currently Pursuing (1st Year)",
    metric: "8.55",
    metricLabel: "CGPA (1st Year)",
    details: "Specializing in Artificial Intelligence and Machine Learning algorithms, software architecture, and neural computing structures."
  },
  {
    degree: "12th Standard (CBSE)",
    institution: "Maharishi Vidya Mandir",
    location: "Kumbakonam",
    status: "Completed",
    metric: "82.6%",
    metricLabel: "Aggregate Score",
    details: "Focused on Physics, Chemistry, Mathematics, and Computer Science."
  },
  {
    degree: "10th Standard (CBSE)",
    institution: "Maharishi Vidya Mandir",
    location: "Kumbakonam",
    status: "Completed",
    metric: "87%",
    metricLabel: "Aggregate Score",
    details: "Foundation in general sciences, mathematics, and computing principles."
  }
];

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 relative">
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
            <GraduationCap className="w-3.5 h-3.5 text-accent-violet" />
            <span className="text-[10px] font-mono tracking-widest text-accent-violet uppercase">Academic Path</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-black uppercase tracking-tight text-white"
          >
            Education <span className="text-gradient-blue-violet">Journey</span>
          </motion.h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-blue to-accent-violet mt-4 rounded-full" />
        </div>

        {/* Timeline Container */}
        <div className="relative border-l border-white/5 ml-4 md:ml-32 pl-8 md:pl-12 py-4 space-y-12">
          
          {/* Vertical Connecting Line Glow */}
          <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-accent-cyan via-accent-blue to-accent-violet opacity-30 pointer-events-none" />

          {educationData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[41px] md:-left-[57px] top-1.5 w-6 h-6 rounded-full bg-black border border-white/10 flex items-center justify-center group-hover:border-accent-cyan/50 transition-colors z-10 shadow-[0_0_10px_rgba(0,0,0,0.5)]">
                <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-accent-cyan to-accent-blue group-hover:scale-125 transition-transform" />
              </div>

              {/* Institution Label on Left (Desktop only) */}
              <div className="hidden md:block absolute -left-44 top-2 w-32 text-right">
                <span className="text-xs font-mono text-gray-500 uppercase tracking-widest block">
                  {item.location}
                </span>
                <span className="text-[10px] font-mono text-accent-cyan/80 mt-1 block">
                  {item.status}
                </span>
              </div>

              {/* Main Card */}
              <div className="glass-card rounded-xl p-6 md:p-8 relative overflow-hidden transition-all duration-300">
                {/* Visual Glow overlay inside card */}
                <div className="absolute -right-24 -top-24 w-48 h-48 bg-accent-violet/5 rounded-full blur-3xl pointer-events-none group-hover:bg-accent-violet/10 transition-colors duration-500" />

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div>
                    {/* Institution (Mobile only display) */}
                    <div className="md:hidden flex flex-wrap gap-2 text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-2">
                      <span>{item.location}</span>
                      <span>•</span>
                      <span className="text-accent-cyan">{item.status}</span>
                    </div>

                    <h3 className="text-lg md:text-xl font-display font-bold text-white group-hover:text-accent-cyan transition-colors">
                      {item.degree}
                    </h3>
                    <p className="text-sm font-sans text-gray-400 mt-1">
                      {item.institution}
                    </p>
                    
                    {item.details && (
                      <p className="text-xs text-gray-500 font-sans mt-4 leading-relaxed max-w-xl">
                        {item.details}
                      </p>
                    )}
                  </div>

                  {/* Score Badge */}
                  <div className="flex flex-col items-start md:items-end justify-center shrink-0">
                    <span className="text-2xl md:text-3xl font-mono font-bold bg-gradient-to-br from-white to-gray-400 bg-clip-text text-transparent group-hover:from-accent-cyan group-hover:to-accent-blue transition-colors">
                      {item.metric}
                    </span>
                    <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider mt-1">
                      {item.metricLabel}
                    </span>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

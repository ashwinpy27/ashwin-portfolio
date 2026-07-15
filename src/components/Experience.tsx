"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2, Award } from "lucide-react";

interface Internship {
  role: string;
  company: string;
  location: string;
  duration: string;
  highlights: string[];
  skills: string[];
}

const internshipsData: Internship[] = [
  {
    role: "Machine Learning Intern",
    company: "Ether Infotech",
    location: "Coimbatore",
    duration: "Jun 2026 – Jul 2026",
    highlights: [
      "Gained hands-on experience in machine learning and related domains, working alongside an industry team at the Coimbatore office.",
      "Applied ML concepts to practical tasks, strengthening real-world business and technical understanding."
    ],
    skills: ["Machine Learning", "Python", "Business Analytics", "Supervised Learning"]
  },
  {
    role: "Data Science Intern",
    company: "Thiranex",
    location: "Remote",
    duration: "Jun 2026 – Jul 2026",
    highlights: [
      "Worked on practical data science projects remotely under industry mentorship.",
      "Completed project-based tasks reviewed periodically by mentors for performance evaluation."
    ],
    skills: ["Data Science", "Data Preprocessing", "Data Analysis", "Python"]
  },
  {
    role: "Artificial Intelligence Intern",
    company: "Pinnacle Labs Pvt Ltd",
    location: "Kolkata",
    duration: "Jun 2026 – Jul 2026",
    highlights: [
      "Completed a focused, one-month AI internship covering practical projects such as Resume Parser, Translator App, Teachable Machine, and Autocorrect Tool concepts.",
      "Built and presented a project demonstration as part of the internship's task submission process."
    ],
    skills: ["Artificial Intelligence", "NLP", "Teachable Machine", "App Development"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/5 mb-4"
          >
            <Briefcase className="w-3.5 h-3.5 text-accent-cyan" />
            <span className="text-[10px] font-mono tracking-widest text-accent-cyan uppercase">Industry Experience</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-black uppercase tracking-tight text-white"
          >
            Internship <span className="text-gradient-cyan-blue">Experience</span>
          </motion.h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-cyan to-accent-blue mt-4 rounded-full" />
        </div>

        {/* Experience Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {internshipsData.map((internship, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card rounded-xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group hover:scale-[1.01] transition-all"
            >
              {/* Top Accent line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-violet opacity-30 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Header info */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-gray-500 uppercase tracking-wider">
                    <Calendar className="w-3.5 h-3.5 text-accent-cyan" />
                    <span>{internship.duration}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-mono text-gray-500">
                    <MapPin className="w-3 h-3" />
                    <span>{internship.location}</span>
                  </div>
                </div>

                {/* Job Title */}
                <h3 className="text-xl font-display font-bold text-white group-hover:text-accent-cyan transition-colors mb-1">
                  {internship.role}
                </h3>
                
                {/* Company Name */}
                <p className="text-sm font-mono text-gray-400 font-medium mb-6">
                  {internship.company}
                </p>

                {/* Bullet Points */}
                <ul className="space-y-3.5 mb-8">
                  {internship.highlights.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-accent-cyan/80 shrink-0 mt-0.5" />
                      <span className="text-xs md:text-sm text-gray-300 leading-relaxed font-sans">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies tags footer */}
              <div className="border-t border-white/5 pt-6">
                <div className="flex flex-wrap gap-1.5">
                  {internship.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded bg-white/[0.02] border border-white/5 text-[9px] font-mono text-gray-400 uppercase tracking-wider"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

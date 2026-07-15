"use client";

import { motion } from "framer-motion";
import { User, Mail, Phone, BookOpen, GraduationCap, Compass } from "lucide-react";

export default function About() {
  const infoItems = [
    { icon: <User className="w-4 h-4 text-accent-cyan" />, label: "Name", value: "Ashwin Ravichandran" },
    { icon: <Mail className="w-4 h-4 text-accent-blue" />, label: "Email", value: "rtashwin07@gmail.com" },
    { icon: <Phone className="w-4 h-4 text-accent-violet" />, label: "Phone", value: "+91 9944428655" },
    { icon: <GraduationCap className="w-4 h-4 text-accent-cyan" />, label: "Education", value: "B.E. CSE (AI & ML)" },
  ];

  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/5 mb-4"
          >
            <Compass className="w-3.5 h-3.5 text-accent-cyan" />
            <span className="text-[10px] font-mono tracking-widest text-accent-cyan uppercase">Overview</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-black uppercase tracking-tight text-white"
          >
            About <span className="text-gradient-cyan-blue">Me</span>
          </motion.h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-cyan to-accent-blue mt-4 rounded-full" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Objective Summary Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-7 glass-card rounded-xl p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-6">
                <BookOpen className="w-5 h-5 text-accent-cyan" />
                <h3 className="text-lg font-display font-bold tracking-tight text-white uppercase">
                  Professional Objective
                </h3>
              </div>
              <p className="text-gray-300 leading-relaxed font-sans text-base mb-6">
                I am a Computer Science undergraduate specializing in Artificial Intelligence & Machine Learning.
                Through hands-on internship experience covering Artificial Intelligence, Data Science, and Machine Learning, 
                combined with practical project experience in predictive modeling and exploratory data analysis using Python, 
                I have built a strong technical foundation.
              </p>
              <p className="text-gray-400 leading-relaxed font-sans text-sm">
                I am actively seeking an internship or entry-level opportunity in Machine Learning or Data Science to apply 
                my technical training to solve real-world problems and contribute to industry-level AI/ML projects.
              </p>
            </div>
            
            <div className="border-t border-white/5 pt-6 mt-6 flex flex-wrap gap-4 text-xs font-mono text-gray-500">
              <span>SPECIALIZATION: AI & ML</span>
              <span>•</span>
              <span>FOCUS: PREDICTIVE MODELING</span>
            </div>
          </motion.div>

          {/* Quick Profile Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 flex flex-col gap-4"
          >
            {infoItems.map((item, idx) => (
              <div
                key={idx}
                className="glass-card rounded-xl p-4.5 flex items-center gap-4 hover:border-white/10 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-gray-500">{item.label}</p>
                  <p className="text-sm font-semibold text-gray-200 mt-0.5">{item.value}</p>
                </div>
              </div>
            ))}
            
            {/* Elegant Callout */}
            <div className="glass-panel border-accent-cyan/10 bg-accent-cyan/[0.01] rounded-xl p-4 flex flex-col justify-center flex-grow">
              <p className="text-xs font-mono text-accent-cyan uppercase tracking-wider mb-1">Current Academic State</p>
              <p className="text-sm font-sans text-gray-300">
                Pursuing engineering degree with a strong focus on algorithmic model design, machine learning pipelines, and deep neural network concepts.
              </p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

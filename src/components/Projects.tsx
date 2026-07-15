"use client";

import { motion } from "framer-motion";
import { Folder, Database, Award, ExternalLink, Terminal } from "lucide-react";

interface Project {
  title: string;
  subtitle?: string;
  highlights: string[];
  tech: string[];
  metrics?: { label: string; value: string }[];
}

const projectsData: Project[] = [
  {
    title: "Titanic Survival Prediction",
    subtitle: "Predictive Classification Model",
    highlights: [
      "Built Logistic Regression, Decision Tree, and Random Forest models using Scikit-learn; applied feature encoding and scaling.",
      "Evaluated models via confusion matrix and ROC-AUC; deployed the best model (Decision Tree, 83.24% accuracy) with Streamlit."
    ],
    tech: ["Scikit-learn", "Streamlit", "Logistic Regression", "Decision Tree", "Random Forest", "Python"],
    metrics: [
      { label: "Best Accuracy", value: "83.24%" },
      { label: "Selected Model", value: "Decision Tree" }
    ]
  },
  {
    title: "Netflix Movies & TV Shows",
    subtitle: "Exploratory Data Analysis",
    highlights: [
      "Used Pandas for data cleaning (missing values, duplicates, type conversion) on a dataset of 8,807 titles.",
      "Built visualizations with Matplotlib and Seaborn to analyze trends across genre, country, and content type."
    ],
    tech: ["Pandas", "Matplotlib", "Seaborn", "Data Visualization", "Python"],
    metrics: [
      { label: "Dataset Size", value: "8,807 Titles" },
      { label: "Focus", value: "Trend Analysis" }
    ]
  },
  {
    title: "Heart Disease Prediction",
    subtitle: "Classification Framework",
    highlights: [
      "Built a classification model using Python and Scikit-learn on patient health data, with preprocessing and performance evaluation."
    ],
    tech: ["Python", "Scikit-learn", "Classification", "Data Preprocessing", "Performance Evaluation"],
    metrics: [
      { label: "Library", value: "Scikit-learn" },
      { label: "Task", value: "Classification" }
    ]
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 relative">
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
            <Folder className="w-3.5 h-3.5 text-accent-violet" />
            <span className="text-[10px] font-mono tracking-widest text-accent-violet uppercase">Projects Showcase</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-black uppercase tracking-tight text-white"
          >
            Predictive & Analytical <span className="text-gradient-blue-violet">Models</span>
          </motion.h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-blue to-accent-violet mt-4 rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card rounded-xl p-6 md:p-8 flex flex-col justify-between relative group hover:scale-[1.01] transition-all"
            >
              <div>
                {/* Visual Accent */}
                <div className="absolute -right-12 -top-12 w-24 h-24 bg-accent-cyan/5 rounded-full blur-2xl pointer-events-none group-hover:bg-accent-cyan/10 transition-colors" />

                {/* Header Icon & Subtitle */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-center text-accent-cyan shadow-[0_2px_10px_rgba(6,182,212,0.05)]">
                    <Database className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/[0.02] border border-white/5 text-[9px] font-mono text-gray-500 uppercase tracking-widest">
                    <Terminal className="w-3 h-3 text-accent-cyan" />
                    <span>ML Pipeline</span>
                  </div>
                </div>

                {/* Project Title */}
                <h3 className="text-xl font-display font-bold text-white group-hover:text-accent-cyan transition-all mb-1">
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="text-xs font-mono text-accent-violet/90 mb-6 tracking-wide">
                    {project.subtitle}
                  </p>
                )}

                {/* Bullet Points */}
                <ul className="space-y-3.5 mb-8">
                  {project.highlights.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2">
                      <span className="text-accent-cyan font-mono text-xs mt-0.5">&gt;</span>
                      <span className="text-xs md:text-sm text-gray-300 leading-relaxed font-sans">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Metrics & Tech Stack */}
              <div>
                {project.metrics && (
                  <div className="grid grid-cols-2 gap-3 mb-6 bg-white/[0.01] border border-white/5 rounded-lg p-3">
                    {project.metrics.map((m, mIdx) => (
                      <div key={mIdx}>
                        <p className="text-[8px] font-mono text-gray-500 uppercase tracking-wider">{m.label}</p>
                        <p className="text-xs font-mono font-bold text-white mt-0.5">{m.value}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="border-t border-white/5 pt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded bg-white/[0.02] border border-white/5 text-[9px] font-mono text-gray-400 uppercase tracking-wider"
                      >
                        {t}
                      </span>
                    ))}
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

"use client";

import { useState } from "react";
import { motion } from "framer-motion"; // wait, let's make sure we use "framer-motion"
import { Mail, Phone, Github, Linkedin, MessageSquare, Copy, Check, Heart } from "lucide-react";

export default function Contact() {
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const contactItems = [
    {
      icon: <Mail className="w-5 h-5 text-accent-cyan" />,
      label: "Email",
      value: "rtashwin07@gmail.com",
      link: "mailto:rtashwin07@gmail.com",
      actionLabel: "Email Me"
    },
    {
      icon: <Phone className="w-5 h-5 text-accent-blue" />,
      label: "Phone",
      value: "+91 9944428655",
      link: "tel:+919944428655",
      actionLabel: "Call Me"
    },
    {
      icon: <Linkedin className="w-5 h-5 text-accent-violet" />,
      label: "LinkedIn",
      value: "linkedin.com/in/ashwin-ravichandran-0809a4382",
      link: "https://linkedin.com/in/ashwin-ravichandran-0809a4382",
      actionLabel: "Connect"
    },
    {
      icon: <Github className="w-5 h-5 text-accent-cyan" />,
      label: "GitHub",
      value: "github.com/ashwinpy27",
      link: "https://github.com/ashwinpy27",
      actionLabel: "Follow"
    }
  ];

  const handleCopy = (value: string, label: string) => {
    navigator.clipboard.writeText(value);
    setCopiedType(label);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <section id="contact" className="pt-24 pb-12 px-6 relative border-t border-white/5">
      <div className="max-w-5xl mx-auto flex flex-col min-h-[60vh] justify-between">
        
        {/* Contact Info Header */}
        <div>
          <div className="flex flex-col items-center text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/5 mb-4"
            >
              <MessageSquare className="w-3.5 h-3.5 text-accent-cyan" />
              <span className="text-[10px] font-mono tracking-widest text-accent-cyan uppercase">Get In Touch</span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-5xl font-display font-black uppercase tracking-tight text-white"
            >
              Contact <span className="text-gradient-cyan-blue">Information</span>
            </motion.h2>
            <div className="w-12 h-1 bg-gradient-to-r from-accent-cyan to-accent-blue mt-4 rounded-full" />
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactItems.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="glass-card rounded-xl p-6 relative flex flex-col justify-between group hover:scale-[1.01] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <button
                      onClick={() => handleCopy(item.value, item.label)}
                      className="p-2 text-gray-500 hover:text-white rounded-lg bg-white/[0.01] hover:bg-white/5 transition-colors border border-white/5"
                      title="Copy details"
                    >
                      {copiedType === item.label ? (
                        <Check className="w-3.5 h-3.5 text-green-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">
                    {item.label}
                  </p>
                  <p className="text-xs font-mono text-gray-300 break-all select-all pr-2">
                    {item.value}
                  </p>
                </div>

                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full py-2.5 rounded-lg border border-white/5 hover:border-accent-cyan/20 bg-white/[0.01] hover:bg-white/[0.03] text-center text-xs font-mono font-medium text-gray-300 hover:text-accent-cyan transition-colors"
                >
                  {item.actionLabel}
                </a>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Minimal Footer */}
        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-mono text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} Ashwin Ravichandran. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 animate-pulse" />
            <span>by</span>
            <span className="text-gray-300 font-semibold">Ashwin Ravichandran</span>
          </div>
        </div>

      </div>
    </section>
  );
}

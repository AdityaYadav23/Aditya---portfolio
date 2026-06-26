"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Download, Eye, FileText } from "lucide-react";

export default function ResumeSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="resume" ref={ref} className="py-24 lg:py-32 bg-surface relative overflow-hidden">
      <div className="absolute inset-0 bg-section-glow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-6"
          >
            <FileText size={28} className="text-accent" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold text-3xl lg:text-4xl text-text-primary mb-4"
          >
            Ready to make an impact{" "}
            <span className="text-gradient">from day one.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-text-secondary leading-relaxed mb-8"
          >
            Computer Engineering graduate with hands-on analytics experience across Python, SQL, Power BI, and Excel. Built real pipelines, real dashboards, real models — not just coursework.
          </motion.p>

          {/* Resume preview card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-surface-2 border border-border rounded-2xl p-6 mb-8 text-left"
          >
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
              <div>
                <p className="font-display font-semibold text-text-primary">Aditya Yadav</p>
                <p className="text-text-tertiary text-xs mt-0.5">Data Analyst · Power BI Developer · SQL Analyst</p>
              </div>
              <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
                <FileText size={14} className="text-accent" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-text-tertiary text-xs mb-2 font-mono">HIGHLIGHTS</p>
                <ul className="space-y-1.5">
                  {[
                    "85% ML accuracy achieved",
                    "100K+ rows SQL pipelines",
                    "6-page Power BI dashboards",
                    "Grade A+ IBM Certification",
                  ].map((h) => (
                    <li key={h} className="flex items-center gap-2 text-text-secondary text-xs">
                      <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-text-tertiary text-xs mb-2 font-mono">CORE SKILLS</p>
                <div className="flex flex-wrap gap-1.5">
                  {["Power BI", "SQL", "Python", "Excel", "Pandas", "DAX"].map((s) => (
                    <span key={s} className="px-2 py-1 bg-surface-3 text-text-tertiary text-xs rounded-md border border-border">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-3 justify-center"
          >
            <a
              href="/resume.pdf"
              download="ADITYA YADAV - Resume.pdf"
              className="flex items-center gap-2 px-6 py-3 bg-accent text-white font-semibold text-sm rounded-lg hover:bg-accent-dim transition-colors shadow-accent"
            >
              <Download size={16} />
              Download Resume (PDF)
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-surface-2 border border-border text-text-primary font-semibold text-sm rounded-lg hover:border-border-hover hover:bg-surface-3 transition-all duration-200"
            >
              <Eye size={16} />
              Preview Online
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

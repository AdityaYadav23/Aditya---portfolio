"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { SKILLS } from "@/lib/data";

const CATEGORIES = [
  "BI & Visualization",
  "Querying & Databases",
  "Programming",
  "Data Engineering",
  "Machine Learning",
  "Storytelling",
  "Strategy",
  "Analysis & Reporting",
];

export default function SkillsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={ref} className="py-24 lg:py-32 bg-surface relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="font-mono text-accent text-xs tracking-widest">SKILLS</span>
          <span className="flex-1 h-px bg-border max-w-16" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:w-1/3"
          >
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-text-primary leading-tight mb-4">
              Full-stack analytics{" "}
              <span className="text-gradient">expertise.</span>
            </h2>
            <p className="text-text-secondary leading-relaxed">
              From raw SQL queries to machine learning pipelines and executive dashboards — every layer of the analytics stack, end to end.
            </p>
          </motion.div>

          {/* Skill bars */}
          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SKILLS.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.06 }}
                className="bg-background border border-border rounded-xl p-4 hover:border-border-hover group transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-display font-semibold text-text-primary text-sm">{skill.name}</p>
                    <p className="text-text-tertiary text-xs mt-0.5">{skill.category}</p>
                  </div>
                  <span className="font-mono text-accent text-sm font-medium">{skill.level}%</span>
                </div>
                <div className="h-1.5 bg-surface-3 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{ duration: 1, delay: 0.4 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-accent-gradient"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tech tag cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="border-t border-border pt-12"
        >
          <p className="text-text-tertiary text-xs font-mono tracking-widest mb-6">TOOLS & PLATFORMS</p>
          <div className="flex flex-wrap gap-2">
            {[
              "Python", "SQL", "MySQL", "Power BI", "DAX", "Excel", "Pandas",
              "NumPy", "Scikit-learn", "Matplotlib", "Git", "GitHub", "VS Code",
              "Jupyter Notebook", "Google Colab", "Antigravity IDE",
              "Random Forest", "Logistic Regression", "SMOTE", "RFM Analysis",
              "EDA", "Feature Engineering", "Statistical Analysis",
            ].map((tool) => (
              <span
                key={tool}
                className="px-3 py-1.5 bg-surface-2 border border-border text-text-secondary text-xs rounded-lg hover:border-accent/30 hover:text-text-primary hover:bg-accent-glow transition-all duration-200 cursor-default"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

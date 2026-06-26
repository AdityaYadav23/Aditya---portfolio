"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Lightbulb, Target, TrendingUp } from "lucide-react";

const PILLARS = [
  {
    icon: TrendingUp,
    title: "Data-Driven Storytelling",
    desc: "Translating complex datasets into clear narratives that drive real business decisions — not just charts for the sake of charts.",
  },
  {
    icon: Target,
    title: "Business-First Thinking",
    desc: "Starting with the business question before touching the data. Comfortable asking 'so what?' at every stage of analysis.",
  },
  {
    icon: Lightbulb,
    title: "End-to-End Pipelines",
    desc: "From raw SQL extractions to polished Power BI dashboards — owning the full analytics workflow independently.",
  },
  {
    icon: GraduationCap,
    title: "Self-Driven Learner",
    desc: "Multiple certifications completed alongside full-time academics, without formal guidance. Comfortable with ambiguity and fast ramp-ups.",
  },
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-section-glow pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="font-mono text-accent text-xs tracking-widest">ABOUT</span>
          <span className="flex-1 h-px bg-border max-w-16" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Main text */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-bold text-3xl lg:text-4xl text-text-primary leading-tight mb-6"
            >
              Analytics that earns a seat
              <br />
              at the{" "}
              <span className="text-gradient">executive table.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 text-text-secondary leading-relaxed"
            >
              <p>
                I&apos;m a Computer Engineering graduate (Mumbai University, 2026) with a focused specialization in data analytics and business intelligence. My work sits at the intersection of technical rigor and business impact — I care as much about the decision a dashboard enables as the SQL that powers it.
              </p>
              <p>
                Proficient in the full analytics stack: Python for EDA and machine learning, SQL for data extraction and transformation, Power BI for interactive dashboards, and Excel for rapid analysis. I&apos;ve built end-to-end pipelines across HR analytics, retail intelligence, and churn prediction — each grounded in a real business question.
              </p>
              <p>
                Currently seeking a Data Analyst role where sharp analytical thinking, a strong technical toolkit, and a genuine interest in problem-solving can create measurable value from day one.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-2"
            >
              {["Mumbai University", "Class of 2026", "Thane, Maharashtra", "Open to Relocation"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 bg-surface-2 border border-border text-text-secondary text-xs rounded-lg"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right: Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PILLARS.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="bg-surface-2 border border-border rounded-xl p-5 hover:border-border-hover hover:shadow-card-hover transition-all duration-300 group"
              >
                <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent/15 transition-colors">
                  <p.icon size={17} className="text-accent" />
                </div>
                <h3 className="font-display font-semibold text-text-primary text-sm mb-2">{p.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

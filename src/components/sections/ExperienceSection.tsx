"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, CheckCircle } from "lucide-react";

export default function ExperienceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} className="py-24 lg:py-32 bg-surface relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="font-mono text-accent text-xs tracking-widest">EXPERIENCE</span>
          <span className="flex-1 h-px bg-border max-w-16" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display font-bold text-3xl lg:text-4xl text-text-primary mb-12"
        >
          Education &{" "}
          <span className="text-gradient">Professional Journey</span>
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Internship */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-surface-2 border border-border rounded-2xl p-6 hover:border-border-hover hover:shadow-card-hover transition-all duration-300"
          >
            <div className="flex items-start gap-4 mb-5">
              <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
                <Briefcase size={18} className="text-accent" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono text-accent bg-accent/10 px-2 py-0.5 rounded-md">2024</span>
                  <span className="text-xs text-text-tertiary">Internship</span>
                </div>
                <h3 className="font-display font-semibold text-text-primary text-lg">Technical Intern</h3>
                <p className="text-text-secondary text-sm font-medium">Robokart</p>
              </div>
            </div>

            <p className="text-text-secondary text-sm leading-relaxed mb-5">
              Facilitated 10+ technical workshops on robotics, embedded systems, and programming for 500+ engineering students. Designed hands-on lab exercises bridging electronics, automation, and sensor theory with practical implementation — consistently receiving positive feedback on clarity and engagement.
            </p>

            <div className="space-y-2.5">
              {[
                "Delivered 10+ workshops to 500+ students",
                "Designed curriculum linking theory to hardware projects",
                "Consistently positive feedback on technical clarity",
              ].map((h) => (
                <div key={h} className="flex items-start gap-2">
                  <CheckCircle size={14} className="text-success mt-0.5 flex-shrink-0" />
                  <p className="text-text-secondary text-sm">{h}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-surface-2 border border-border rounded-2xl p-6 hover:border-border-hover transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-accent-2/10 border border-accent-2/20 flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={18} className="text-accent-2" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono text-accent-2 bg-accent-2/10 px-2 py-0.5 rounded-md">2022 – 2026</span>
                  </div>
                  <h3 className="font-display font-semibold text-text-primary">B.E. Computer Science</h3>
                  <p className="text-text-secondary text-sm">K.C. College of Engineering, Thane</p>
                  <p className="text-text-tertiary text-xs mt-0.5">Mumbai University</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {["DSA", "OOP", "OS", "DBMS", "Computer Networks", "Discrete Math"].map((c) => (
                      <span key={c} className="px-2 py-1 bg-surface-3 text-text-tertiary text-xs rounded-md border border-border">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-surface-2 border border-border rounded-2xl p-6 hover:border-border-hover transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-warning/10 border border-warning/20 flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={18} className="text-warning" />
                </div>
                <div>
                  <span className="text-xs font-mono text-warning bg-warning/10 px-2 py-0.5 rounded-md block mb-1 w-fit">2022</span>
                  <h3 className="font-display font-semibold text-text-primary">HSC — Science</h3>
                  <p className="text-text-secondary text-sm">R.J. College of Science, Mumbai</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

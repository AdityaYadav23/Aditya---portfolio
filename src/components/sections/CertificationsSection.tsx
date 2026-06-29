"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, BadgeCheck } from "lucide-react";
import { CERTIFICATIONS } from "@/lib/data";
import Link from "next/link";

export default function CertificationsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="certifications" ref={ref} className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="font-mono text-accent text-xs tracking-widest">CERTIFICATIONS</span>
          <span className="flex-1 h-px bg-border max-w-16" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:w-1/3"
          >
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-text-primary leading-tight mb-4">
              Verified skills,{" "}
              <span className="text-gradient">continuous growth.</span>
            </h2>
            <p className="text-text-secondary leading-relaxed">
              All certifications completed alongside full-time academics — no boot camp, no shortcuts, no formal guidance. Just deliberate upskilling.
            </p>
          </motion.div>

          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CERTIFICATIONS.map((cert, i) => {
              const CardContent = (
                <>
                  {/* Accent line */}
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl"
                    style={{ background: cert.color }}
                  />

                  <div className="flex items-start gap-3 mb-3">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: `${cert.color}15`, border: `1px solid ${cert.color}25` }}
                    >
                      <Award size={16} style={{ color: cert.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-semibold text-text-primary text-sm leading-tight flex items-center gap-1.5">
                        {cert.title}
                        {"link" in cert && cert.link && (
                          <svg
                            className="w-3.5 h-3.5 text-text-tertiary opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                        )}
                      </h3>
                      <p className="text-text-tertiary text-xs mt-0.5">{cert.issuer}</p>
                    </div>
                  </div>

                  <p className="text-text-secondary text-xs leading-relaxed mb-3">{cert.description}</p>

                  {cert.grade && (
                    <div className="flex items-center gap-1.5">
                      <BadgeCheck size={13} style={{ color: cert.color }} />
                      <span className="text-xs font-medium" style={{ color: cert.color }}>
                        {cert.grade}
                      </span>
                    </div>
                  )}
                </>
              );

              if ("link" in cert && cert.link) {
                return (
                  <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, y: 24 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                    className="bg-surface-2 border border-border rounded-xl hover:border-border-hover hover:shadow-card-hover transition-all duration-300 group relative overflow-hidden flex flex-col"
                  >
                    <Link
                      href={`/certifications/${cert.id}/`}
                      className="p-5 flex-1 block cursor-pointer"
                    >
                      {CardContent}
                    </Link>
                  </motion.div>
                );
              }

              return (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                  className="bg-surface-2 border border-border rounded-xl p-5 hover:border-border-hover hover:shadow-card-hover transition-all duration-300 group relative overflow-hidden flex flex-col"
                >
                  {CardContent}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

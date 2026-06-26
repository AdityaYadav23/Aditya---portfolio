"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, ChevronDown, Github, Linkedin, MapPin } from "lucide-react";
import { STATS } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16">
      {/* Background */}
      <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
      <div className="absolute inset-0 grid-dot-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Left: Text */}
          <div className="flex-1 text-center lg:text-left">
            {/* Status badge */}
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              Available for opportunities
            </motion.div>

            {/* Name */}
            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="font-display font-bold text-5xl lg:text-7xl text-text-primary leading-[1.05] tracking-tight mb-4"
            >
              Aditya
              <br />
              <span className="text-gradient">Yadav</span>
            </motion.h1>

            {/* Title */}
            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="font-mono text-text-secondary text-sm lg:text-base mb-3 tracking-wider"
            >
              Data Analyst · Power BI Developer · SQL Analyst
            </motion.p>

            {/* Tagline */}
            <motion.p
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-text-secondary text-lg lg:text-xl max-w-lg mx-auto lg:mx-0 mb-2 leading-relaxed"
            >
              Transforming raw data into{" "}
              <span className="text-text-primary font-medium">business intelligence</span>{" "}
              that drives decisions at every level of an organization.
            </motion.p>

            <motion.div
              custom={3.5}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex items-center gap-1.5 text-text-tertiary text-sm mb-8 justify-center lg:justify-start"
            >
              <MapPin size={13} />
              Thane, Maharashtra · Mumbai University, Class of 2026
            </motion.div>

            {/* CTAs */}
            <motion.div
              custom={4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-col sm:flex-row items-center gap-3 mb-8 justify-center lg:justify-start"
            >
              <a
                href="#projects"
                className="group flex items-center gap-2 px-6 py-3 bg-accent text-white font-semibold text-sm rounded-lg hover:bg-accent-dim transition-all duration-200 shadow-accent"
              >
                View Projects
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a
                href="/resume.pdf"
                download="ADITYA YADAV - Resume.pdf"
                className="flex items-center gap-2 px-6 py-3 bg-surface-2 border border-border text-text-primary font-semibold text-sm rounded-lg hover:border-border-hover hover:bg-surface-3 transition-all duration-200"
              >
                <Download size={16} />
                Download Resume
              </a>
              <a
                href="#contact"
                className="px-6 py-3 text-text-secondary font-medium text-sm rounded-lg hover:text-text-primary transition-colors"
              >
                Contact Me →
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              custom={5}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex items-center gap-4 justify-center lg:justify-start"
            >
              <a
                href="https://github.com/AdityaYadav23"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-text-tertiary hover:text-text-primary text-sm transition-colors"
              >
                <Github size={16} />
                GitHub
              </a>
              <span className="w-px h-4 bg-border" />
              <a
                href="https://linkedin.com/in/aditya-yadav2003"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-text-tertiary hover:text-text-primary text-sm transition-colors"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
            </motion.div>
          </div>

          {/* Right: Profile + Stats */}
          <div className="flex-shrink-0 flex flex-col items-center gap-6">
            {/* Profile image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="w-56 h-56 lg:w-72 lg:h-72 rounded-2xl bg-surface-2 border border-border overflow-hidden relative group">
                <Image
                  src="/profile.jpg"
                  alt="Aditya Yadav"
                  width={288}
                  height={288}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                />
                {/* Corner decorations */}
                <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-accent/40 pointer-events-none" />
                <div className="absolute bottom-3 left-3 w-2 h-2 rounded-full bg-accent-2/40 pointer-events-none" />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-3 -right-3 glass rounded-xl px-3 py-2 border border-border shadow-card">
                <p className="text-xs font-mono text-accent font-medium">85% accuracy</p>
                <p className="text-xs text-text-tertiary">ML model</p>
              </div>
            </motion.div>

            {/* Stats grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-2 gap-3 w-full max-w-xs"
            >
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-surface-2 border border-border rounded-xl p-4 text-center hover:border-border-hover transition-colors"
                >
                  <p className="font-display font-bold text-2xl text-text-primary">{stat.value}</p>
                  <p className="text-text-secondary text-xs font-medium mt-0.5">{stat.label}</p>
                  <p className="text-text-tertiary text-xs mt-0.5">{stat.sub}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-tertiary"
      >
        <span className="text-xs font-mono tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}

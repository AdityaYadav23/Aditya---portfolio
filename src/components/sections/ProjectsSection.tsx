"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Github, ExternalLink, TrendingUp, Users, ShoppingCart, DollarSign } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import Link from "next/link";

const PROJECT_ICONS = [Users, TrendingUp, ShoppingCart, DollarSign];

function ProjectCard({ project, index, inView }: { project: typeof PROJECTS[0]; index: number; inView: boolean }) {
  const [hovered, setHovered] = useState(false);
  const Icon = PROJECT_ICONS[index] || TrendingUp;

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="bg-surface-2 border border-border rounded-2xl overflow-hidden hover:border-border-hover hover:shadow-card-hover transition-all duration-300 flex flex-col group/card"
    >
      <Link href={`/projects/${project.id}/`} className="flex flex-col flex-1">
        {/* Card header / visual */}
        <div
          className="h-44 relative overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${project.color}15 0%, ${project.color}05 100%)` }}
        >
          <div className="absolute inset-0 grid-dot-pattern opacity-30" />
          {/* Animated accent orb */}
          <motion.div
            animate={hovered ? { scale: 1.2, opacity: 0.6 } : { scale: 1, opacity: 0.3 }}
            transition={{ duration: 0.4 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full blur-2xl"
            style={{ background: project.color }}
          />

          {/* Icon + Category */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: `${project.color}20`, border: `1px solid ${project.color}30` }}
            >
              <Icon size={17} style={{ color: project.color }} />
            </div>
            <span
              className="text-xs font-mono font-medium px-2 py-1 rounded-md"
              style={{ color: project.color, background: `${project.color}15` }}
            >
              {project.category}
            </span>
          </div>

          {/* Mock dashboard elements */}
          <div className="absolute bottom-4 right-4 flex gap-2 opacity-40">
            {[60, 80, 45, 90, 70].map((h, i) => (
              <div
                key={i}
                className="w-2 rounded-t"
                style={{ height: `${h * 0.4}px`, background: project.color, marginTop: `${(90 - h) * 0.4}px` }}
              />
            ))}
          </div>
        </div>

        {/* Card body */}
        <div className="p-6 flex flex-col flex-1">
          <div className="mb-4">
            <p className="text-text-tertiary text-xs font-mono mb-1">{project.subtitle}</p>
            <h3 className="font-display font-bold text-text-primary text-lg leading-tight group-hover/card:text-accent transition-colors">
              {project.title}
            </h3>
          </div>

          <p className="text-text-secondary text-sm leading-relaxed mb-5 flex-1">{project.description}</p>

          {/* Impact bullets */}
          <div className="mb-5 space-y-2">
            {project.impact.map((item) => (
              <div key={item} className="flex items-start gap-2">
                <span className="w-1 h-1 rounded-full mt-2 flex-shrink-0" style={{ background: project.color }} />
                <p className="text-text-secondary text-xs leading-relaxed">{item}</p>
              </div>
            ))}
          </div>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2 py-1 bg-surface-3 border border-border text-text-tertiary text-xs rounded-md"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </Link>

      {/* Buttons */}
      <div className="px-6 pb-6 pt-4 border-t border-border flex items-center gap-2">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-surface-3 border border-border text-text-secondary hover:text-text-primary hover:border-border-hover text-xs font-medium rounded-lg transition-all duration-200"
        >
          <Github size={14} />
          GitHub
        </a>
        {project.demo ? (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-all duration-200"
            style={{ color: project.color, background: `${project.color}10`, border: `1px solid ${project.color}25` }}
          >
            <ExternalLink size={14} />
            Live Demo
          </a>
        ) : (
          <span className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg text-text-tertiary bg-surface-3 border border-border cursor-not-allowed opacity-50">
            <ExternalLink size={14} />
            Demo Soon
          </span>
        )}
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="font-mono text-accent text-xs tracking-widest">PROJECTS</span>
          <span className="flex-1 h-px bg-border max-w-16" />
        </motion.div>

        <div className="flex flex-col lg:flex-row items-end justify-between gap-6 mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold text-3xl lg:text-4xl text-text-primary leading-tight max-w-xl"
          >
            Analytics work that speaks{" "}
            <span className="text-gradient">for itself.</span>
          </motion.h2>

          <motion.a
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            href="https://github.com/AdityaYadav23"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-text-secondary hover:text-text-primary text-sm transition-colors flex-shrink-0"
          >
            <Github size={16} />
            View all on GitHub →
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}

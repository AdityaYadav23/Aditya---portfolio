import { PROJECTS } from "@/lib/data";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import Link from "next/link";
import { ArrowLeft, Github, ExternalLink, Activity, Target, Compass, Award } from "lucide-react";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    id: String(project.id),
  }));
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const project = PROJECTS.find((p) => String(p.id) === params.id);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-surface text-text-primary p-6">
        <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
        <Link href="/" className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-dim transition-colors">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-surface min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-6">
          {/* Back button */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary text-sm font-medium mb-8 transition-colors group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            Back to Projects
          </Link>

          {/* Header */}
          <div className="mb-8">
            <span
              className="text-xs font-mono font-semibold px-2.5 py-1 rounded-md"
              style={{ color: project.color, background: `${project.color}15` }}
            >
              {project.category}
            </span>
            <h1 className="font-display font-bold text-4xl lg:text-5xl text-text-primary mt-4 mb-2 leading-tight">
              {project.title}
            </h1>
            <p className="text-text-tertiary font-mono text-sm">{project.subtitle}</p>
          </div>

          {/* Visual Display */}
          <div
            className="w-full h-80 lg:h-96 rounded-2xl border border-border overflow-hidden relative mb-12 flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${project.color}15 0%, ${project.color}05 100%)` }}
          >
            <div className="absolute inset-0 grid-dot-pattern opacity-30 pointer-events-none" />
            
            {/* Visual Dashboard Screen Mockup / Real Image */}
            {project.image && (
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover absolute inset-0 opacity-90 transition-opacity duration-300 hover:opacity-100"
              />
            )}

            <div className="relative z-10 flex flex-col items-center justify-center p-8 text-center max-w-lg">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 bg-surface-2 border border-border shadow-md"
              >
                <Activity size={24} style={{ color: project.color }} />
              </div>
              <div className="bg-surface-2/95 backdrop-blur border border-border p-4 rounded-xl shadow-card">
                <span className="text-xs font-mono text-text-secondary block mb-1">Interactive Dashboard Screenshot</span>
                <span className="text-text-tertiary text-xs font-mono">Place a screenshot at `{project.image}` to display it here</span>
              </div>
            </div>
          </div>

          {/* Content sections */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left: Main Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* Problem Solved */}
              <div>
                <h2 className="font-display font-bold text-xl text-text-primary flex items-center gap-2 mb-3">
                  <Target size={18} style={{ color: project.color }} />
                  The Problem
                </h2>
                <p className="text-text-secondary text-base leading-relaxed">
                  {project.problemDescription}
                </p>
              </div>

              {/* Solution */}
              <div>
                <h2 className="font-display font-bold text-xl text-text-primary flex items-center gap-2 mb-3">
                  <Compass size={18} style={{ color: project.color }} />
                  The Solution
                </h2>
                <p className="text-text-secondary text-base leading-relaxed">
                  {project.solutionDescription}
                </p>
              </div>

              {/* Report Details */}
              <div>
                <h2 className="font-display font-bold text-xl text-text-primary flex items-center gap-2 mb-3">
                  <Award size={18} style={{ color: project.color }} />
                  Dashboard & Report Breakdown
                </h2>
                <p className="text-text-secondary text-base leading-relaxed">
                  {project.reportExplanation}
                </p>
              </div>
            </div>

            {/* Right: Sidebar Metadata */}
            <div className="space-y-6">
              {/* Tech Stack */}
              <div className="bg-surface-2 border border-border rounded-xl p-5">
                <h3 className="font-display font-bold text-sm text-text-primary mb-3">Technologies</h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 bg-surface-3 border border-border text-text-secondary text-xs rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Impact / Results */}
              <div className="bg-surface-2 border border-border rounded-xl p-5">
                <h3 className="font-display font-bold text-sm text-text-primary mb-3">Key Results</h3>
                <ul className="space-y-3">
                  {project.impact.map((item, idx) => (
                    <li key={idx} className="flex gap-2.5 items-start">
                      <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: project.color }} />
                      <span className="text-text-secondary text-xs leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Links */}
              <div className="flex flex-col gap-2 pt-2">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-surface-2 border border-border text-text-primary hover:border-border-hover text-sm font-semibold rounded-lg transition-all duration-200"
                >
                  <Github size={16} />
                  Code Repository
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-lg transition-all duration-200"
                    style={{ color: '#fff', background: project.color }}
                  >
                    <ExternalLink size={16} />
                    Live Dashboard
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

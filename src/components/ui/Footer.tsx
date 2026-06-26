import { Github, Linkedin, Mail, BarChart2 } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
              <BarChart2 size={14} className="text-accent" />
            </div>
            <span className="font-display font-semibold text-text-primary text-sm">
              Aditya Yadav
            </span>
          </div>

          <p className="text-text-tertiary text-sm text-center">
            Data Analyst · Power BI Developer · SQL Analyst
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/AdityaYadav23"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-text-tertiary hover:text-text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com/in/aditya-yadav2003"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-text-tertiary hover:text-text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:adityayadav23.official@gmail.com"
              className="p-2 text-text-tertiary hover:text-text-primary transition-colors"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-text-tertiary text-xs">
            © {year} Aditya Yadav. Built with Next.js & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}

import { CERTIFICATIONS } from "@/lib/data";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import Link from "next/link";
import { ArrowLeft, Award, ExternalLink } from "lucide-react";

export function generateStaticParams() {
  // Only pre-render certification pages that have associated files
  return CERTIFICATIONS.filter((cert) => cert.id && cert.link).map((cert) => ({
    id: cert.id,
  }));
}

export default function CertificationPage({ params }: { params: { id: string } }) {
  const cert = CERTIFICATIONS.find((c) => c.id === params.id);

  if (!cert) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-surface text-text-primary p-6">
        <h1 className="text-2xl font-bold mb-4">Certification Not Found</h1>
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
        <div className="max-w-5xl mx-auto px-6">
          {/* Back button */}
          <Link
            href="/#certifications"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary text-sm font-medium mb-8 transition-colors group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            Back to Certifications
          </Link>

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <span
                className="text-xs font-mono font-semibold px-2.5 py-1 rounded-md"
                style={{ color: cert.color, background: `${cert.color}15` }}
              >
                {cert.grade || "Completed"}
              </span>
              <h1 className="font-display font-bold text-3xl lg:text-4xl text-text-primary mt-4 mb-2 leading-tight flex items-center gap-2.5">
                <Award size={32} style={{ color: cert.color }} />
                {cert.title}
              </h1>
              <p className="text-text-tertiary text-sm font-mono">{cert.issuer}</p>
            </div>

            {cert.link && (
              <a
                href={cert.link}
                download
                className="flex items-center justify-center gap-2 px-5 py-2.5 bg-surface-2 border border-border hover:border-border-hover text-text-primary text-sm font-semibold rounded-lg transition-all duration-200"
              >
                <ExternalLink size={16} />
                Download PDF
              </a>
            )}
          </div>

          {/* Embed Certificate PDF */}
          {cert.link ? (
            <div className="w-full aspect-[4/3] min-h-[500px] lg:min-h-[700px] rounded-2xl border border-border overflow-hidden bg-surface-2 relative shadow-card">
              <iframe
                src={`${cert.link}#toolbar=0`}
                className="w-full h-full border-none"
                title={cert.title}
              />
            </div>
          ) : (
            <div className="w-full h-96 rounded-2xl border border-border bg-surface-2 flex flex-col items-center justify-center text-center p-8">
              <Award size={48} className="text-text-tertiary mb-4" />
              <p className="text-text-secondary">No PDF file is linked for this certification.</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

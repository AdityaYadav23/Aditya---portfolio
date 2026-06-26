import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aditya Yadav — Data Analyst & Power BI Developer",
  description:
    "Data Analyst specializing in Power BI, SQL, Python, and Business Intelligence. Transforming complex datasets into actionable insights for enterprise stakeholders.",
  keywords: [
    "Data Analyst",
    "Power BI Developer",
    "SQL Analyst",
    "Python",
    "Business Intelligence",
    "Dashboard Development",
    "Aditya Yadav",
  ],
  authors: [{ name: "Aditya Yadav" }],
  creator: "Aditya Yadav",
  openGraph: {
    type: "website",
    title: "Aditya Yadav — Data Analyst",
    description:
      "Transforming data into business insights with Power BI, SQL, and Python.",
    siteName: "Aditya Yadav Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aditya Yadav — Data Analyst",
    description: "Transforming data into business insights.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}

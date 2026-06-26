export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const SKILLS = [
  { name: "Power BI", category: "BI & Visualization", level: 92 },
  { name: "SQL / MySQL", category: "Querying & Databases", level: 90 },
  { name: "Python", category: "Programming", level: 88 },
  { name: "Microsoft Excel", category: "Analysis & Reporting", level: 87 },
  { name: "Pandas & NumPy", category: "Data Engineering", level: 85 },
  { name: "Data Visualization", category: "Storytelling", level: 88 },
  { name: "Data Cleaning", category: "Data Engineering", level: 90 },
  { name: "Business Analytics", category: "Strategy", level: 83 },
  { name: "Dashboard Development", category: "BI & Visualization", level: 91 },
  { name: "Scikit-learn", category: "Machine Learning", level: 78 },
];

export const PROJECTS = [
  {
    id: 1,
    title: "HR Workforce Analytics Dashboard",
    subtitle: "Attrition Intelligence Platform",
    description:
      "End-to-end workforce analytics solution analyzing 1,470+ employee records to identify attrition risk factors across 9 departments. Built a multi-page Power BI report surfacing satisfaction distributions, salary band gaps, and demographic breakdowns — enabling HR leadership to act before talent walks out the door.",
    impact: [
      "Identified top attrition drivers across 9 departments",
      "Logistic regression scoring ranked employees by flight risk",
      "Real-time HR monitoring with Power BI drillthrough",
    ],
    tech: ["Python", "Power BI", "Pandas", "NumPy", "Excel", "DAX"],
    color: "#4F8EF7",
    github: "https://github.com/AdityaYadav23",
    demo: null,
    category: "HR Analytics",
  },
  {
    id: 2,
    title: "Customer Churn Prediction Model",
    subtitle: "Retention Intelligence Engine",
    description:
      "Production-grade churn prediction pipeline achieving 85% accuracy with Random Forest. Applied SMOTE to correct class imbalance — improving minority-class recall by 18%. Deep EDA surfaced the top 5 churn drivers (contract type, tenure, monthly charges, tech support, internet service) with correlation heatmaps and feature importance plots.",
    impact: [
      "85% prediction accuracy with Random Forest",
      "18% improvement in minority-class recall via SMOTE",
      "Actionable retention segments by customer LTV tier",
    ],
    tech: ["Python", "Scikit-learn", "Pandas", "Matplotlib", "SMOTE"],
    color: "#7C5CFC",
    github: "https://github.com/AdityaYadav23",
    demo: null,
    category: "Machine Learning",
  },
  {
    id: 3,
    title: "Retail Sales & Segmentation Analysis",
    subtitle: "Revenue Intelligence Suite",
    description:
      "Multi-region retail analytics across 100K+ row datasets using SQL CTEs, window functions, and JOINs — cutting data prep time by 40%. RFM segmentation classified customers into 4 value tiers. A 6-page Power BI dashboard with dynamic slicers revealed seasonal demand spikes and underperforming SKUs with data-backed pricing recommendations.",
    impact: [
      "40% reduction in data preparation time",
      "100K+ rows processed across multi-region datasets",
      "RFM segmentation into 4 actionable customer tiers",
    ],
    tech: ["SQL", "Python", "Power BI", "Excel", "DAX", "MySQL"],
    color: "#22C55E",
    github: "https://github.com/AdityaYadav23",
    demo: null,
    category: "Business Intelligence",
  },
  {
    id: 4,
    title: "Financial Analytics Dashboard",
    subtitle: "Executive Financial Command Center",
    description:
      "Interactive financial intelligence dashboard delivering real-time P&L visibility, budget variance tracking, and cash flow forecasting. Designed for C-suite decision-making with executive KPI summaries, trend analysis across fiscal quarters, and automated anomaly flagging — translating complex financial data into strategic narratives.",
    impact: [
      "Executive-ready KPI cards with trend indicators",
      "Automated budget variance and anomaly detection",
      "Quarterly P&L and cash flow forecasting models",
    ],
    tech: ["Power BI", "Excel", "DAX", "Python", "SQL"],
    color: "#F59E0B",
    github: "https://github.com/AdityaYadav23",
    demo: null,
    category: "Finance Analytics",
  },
];

export const EXPERIENCE = [
  {
    role: "Technical Intern",
    company: "Robokart",
    period: "2024",
    type: "Internship",
    description:
      "Facilitated 10+ technical workshops on robotics, embedded systems, and programming for 500+ engineering students. Designed hands-on lab exercises bridging electronics, automation, and sensor theory with practical implementation.",
    highlights: [
      "500+ students across 10+ workshops",
      "Consistently positive feedback on clarity and engagement",
      "Improved participant project completion rates",
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: "Data Analyst Course",
    issuer: "IBM SkillsBuild | ICT Academy",
    grade: "A+",
    description: "Excel, SQL, Python, Power BI, Data Visualization & Statistics",
    color: "#4F8EF7",
  },
  {
    title: "Python Bootcamp — 100 Days of Code",
    issuer: "Udemy",
    grade: null,
    description: "Advanced Python, OOP, REST APIs, Automation",
    color: "#7C5CFC",
  },
  {
    title: "SQL Basic, Intermediate & Advanced",
    issuer: "HackerRank",
    grade: "Verified",
    description: "Query writing and optimization — all three levels",
    color: "#22C55E",
  },
  {
    title: "Java Programming Certificate",
    issuer: "Apna College",
    grade: null,
    description: "Core Java fundamentals and OOP principles",
    color: "#F59E0B",
  },
  {
    title: "Introduction to Machine Learning",
    issuer: "Coursera",
    grade: "Expected Aug 2026",
    description: "Scikit-learn, model evaluation, feature engineering",
    color: "#EC4899",
  },
  {
    title: "Introduction to Generative AI Studio",
    issuer: "Simplilearn",
    grade: null,
    description: "Generative AI concepts and studio tooling",
    color: "#06B6D4",
  },
];

export const STATS = [
  { value: "85%", label: "Model Accuracy", sub: "Churn Prediction" },
  { value: "100K+", label: "Rows Processed", sub: "Retail Analytics" },
  { value: "40%", label: "Faster Prep", sub: "SQL Optimization" },
  { value: "500+", label: "Students Reached", sub: "Technical Workshops" },
];

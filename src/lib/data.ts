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
    problemDescription:
      "High employee turnover (attrition) incurs severe costs in recruitment, onboarding, and lost productivity. HR departments often lack centralized, real-time insights to identify which departments or salary bands are most vulnerable, and what specific factors (like overtime or job satisfaction) are driving employees to leave.",
    solutionDescription:
      "Developed an end-to-end HR analytics system combining Python for predictive machine learning and Power BI for executive dashboard reporting. The solution ingests employee demographics and engagement metrics to classify employees by flight risk and highlights actionable organizational insights.",
    reportExplanation:
      "A comprehensive multi-page Power BI report featuring: (1) Attrition Overview Funnel with key metrics (attrition rate, average tenure), (2) Demographic Analysis (age, gender, marital status), (3) Compensation Analysis mapping salary bands against role satisfaction, and (4) Job Role Profiles detailing department-specific turnover drivers.",
    impact: [
      "Identified top attrition drivers across 9 departments",
      "Logistic regression scoring ranked employees by flight risk",
      "Real-time HR monitoring with Power BI drillthrough",
    ],
    tech: ["Python", "Power BI", "Pandas", "NumPy", "Excel", "DAX"],
    color: "#4F8EF7",
    github: "https://github.com/AdityaYadav23/HR-Workforce-Analytics-Dashboard",
    demo: null,
    category: "HR Analytics",
    image: "/projects/hr-analytics.png"
  },
  {
    id: 2,
    title: "Customer Churn Prediction Model",
    subtitle: "Retention Intelligence Engine",
    description:
      "Production-grade churn prediction pipeline achieving 85% accuracy with Random Forest. Applied SMOTE to correct class imbalance — improving minority-class recall by 18%. Deep EDA surfaced the top 5 churn drivers (contract type, tenure, monthly charges, tech support, internet service) with correlation heatmaps and feature importance plots.",
    problemDescription:
      "Acquiring new customers is 5-25x more expensive than retaining existing ones. The marketing and customer success teams needed a way to predict which customers are at high risk of cancelling their subscriptions, allowing them to launch targeted retention campaigns before the cancellation occurs.",
    solutionDescription:
      "Built a robust customer churn prediction pipeline in Python. Cleaned raw customer transaction data, performed feature engineering, and addressed severe class imbalance (non-churners vs churners) using Synthetic Minority Over-sampling Technique (SMOTE). Trained and benchmarked multiple classifiers, with the Random Forest model achieving peak recall.",
    reportExplanation:
      "An analytical dashboard and machine learning model detailing: (1) Baseline churn rate and demographic distribution, (2) Model Feature Importance plot highlighting the top 5 churn indicators (Contract type, tenure, monthly charges, tech support availability, and internet service type), and (3) Customer Lifetime Value (LTV) segmentation tiers linked with churn risk probability.",
    impact: [
      "85% prediction accuracy with Random Forest",
      "18% improvement in minority-class recall via SMOTE",
      "Actionable retention segments by customer LTV tier",
    ],
    tech: ["Python", "Scikit-learn", "Pandas", "Matplotlib", "SMOTE"],
    color: "#7C5CFC",
    github: "https://github.com/AdityaYadav23/Customer-Churn-Prediction-Model",
    demo: null,
    category: "Machine Learning",
    image: "/projects/customer-churn.png"
  },
  {
    id: 3,
    title: "Retail Sales & Segmentation Analysis",
    subtitle: "Revenue Intelligence Suite",
    description:
      "Multi-region retail analytics across 100K+ row datasets using SQL CTEs, window functions, and JOINs — cutting data prep time by 40%. RFM segmentation classified customers into 4 value tiers. A 6-page Power BI dashboard with dynamic slicers revealed seasonal demand spikes and underperforming SKUs with data-backed pricing recommendations.",
    problemDescription:
      "With sales spread across multiple regions, channels, and product categories, the retail management team could not easily track revenue trends, identify high-value customer segments, or spot low-margin products. Data preparation and extraction from MySQL was slow and manual.",
    solutionDescription:
      "Authored optimized SQL scripts utilizing CTEs, JOINs, and window functions to query and aggregate over 100,000 rows of transactional data, accelerating report refresh times. Conducted RFM (Recency, Frequency, Monetary) analysis to segment the customer base, and constructed a dynamic 6-page dashboard in Power BI.",
    reportExplanation:
      "A 6-page interactive executive Power BI suite including: (1) Sales Performance Overview with cross-filtering, (2) RFM Segment Matrix classifying customers into 4 tiers (Champions, Loyal, At-Risk, Lost), (3) Product Performance Matrix tracking profit margins by SKU, (4) Regional Geography Map showing top-revenue zones, and (5) Trend Analysis showing seasonal demand spikes.",
    impact: [
      "40% reduction in data preparation time",
      "100K+ rows processed across multi-region datasets",
      "RFM segmentation into 4 actionable customer tiers",
    ],
    tech: ["SQL", "Python", "Power BI", "Excel", "DAX", "MySQL"],
    color: "#22C55E",
    github: "https://github.com/AdityaYadav23/Retail-Sales-Segmentation-Analysis",
    demo: null,
    category: "Business Intelligence",
    image: "/projects/retail-sales.png"
  },
  {
    id: 4,
    title: "Financial Analytics Dashboard",
    subtitle: "Executive Financial Command Center",
    description:
      "Interactive financial intelligence dashboard delivering real-time P&L visibility, budget variance tracking, and cash flow forecasting. Designed for C-suite decision-making with executive KPI summaries, trend analysis across fiscal quarters, and automated anomaly flagging — translating complex financial data into strategic narratives.",
    problemDescription:
      "Corporate finance teams struggle with delayed reporting. Decision-makers lack dynamic views of quarterly Profit and Loss (P&L) statements, cash flows, and budget vs. actual variances, making it difficult to detect financial anomalies or predict end-of-year outcomes.",
    solutionDescription:
      "Designed and developed a corporate financial control dashboard in Power BI. Integrated multiple ledger sources using Excel and SQL, implemented complex DAX measures to calculate rolling averages, budget deviations, and YoY growth, and built forecasting models using Python forecasting scripts.",
    reportExplanation:
      "An executive command center dashboard displaying: (1) Executive Summary Cards showing Net Revenue, COGS, Gross Margin, and Net Profit, (2) Budget vs. Actual Variance analysis with drilldown options, (3) Cash Flow Analysis modeling inflows and outflows, and (4) Forecast Outlook presenting predictive margins for future quarters.",
    impact: [
      "Executive-ready KPI cards with trend indicators",
      "Automated budget variance and anomaly detection",
      "Quarterly P&L and cash flow forecasting models",
    ],
    tech: ["Power BI", "Excel", "DAX", "Python", "SQL"],
    color: "#F59E0B",
    github: "https://github.com/AdityaYadav23/Financial-Analytics-Dashboard",
    demo: null,
    category: "Finance Analytics",
    image: "/projects/financial-analytics.png"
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
    id: "data-manipulation-sql-server",
    title: "Data Manipulation and Transactions in SQL Server",
    issuer: "Microsoft | Coursera",
    grade: "Completed",
    description: "Advanced SQL Server querying, transaction management, and database manipulation.",
    color: "#00A4EF",
    link: "/certificates/Data Manipulation And Transaction IN SQL Server.pdf",
  },
  {
    id: "power-bi-virtual-agents",
    title: "Power BI & Power Virtual Agents",
    issuer: "Microsoft | Coursera",
    grade: "Completed",
    description: "Data visualization, dashboard design, and chatbot integration using Power Virtual Agents.",
    color: "#F59E0B",
    link: "/certificates/Power BI & Power Virtual Agents Certificate.pdf",
  },
  {
    id: "data-analyst-ibm",
    title: "Data Analyst Course",
    issuer: "IBM SkillsBuild | ICT Academy",
    grade: "A+",
    description: "Excel, SQL, Python, Power BI, Data Visualization & Statistics",
    color: "#4F8EF7",
    link: "/certificates/IBM - Data Analyst Certificate.pdf",
  },
  {
    id: "python-bootcamp",
    title: "Python Bootcamp — 100 Days of Code",
    issuer: "Udemy",
    grade: "Completed",
    description: "Advanced Python, OOP, REST APIs, Automation",
    color: "#7C5CFC",
    link: "/certificates/UDemy - 100 days of python.pdf",
  },
  {
    id: "sql-basic",
    title: "SQL (Basic)",
    issuer: "HackerRank",
    grade: "Verified",
    description: "Query writing and optimization — Basic concepts",
    color: "#22C55E",
    link: "/certificates/sql_basic certificate.pdf",
  },
  {
    id: "sql-intermediate",
    title: "SQL (Intermediate)",
    issuer: "HackerRank",
    grade: "Verified",
    description: "Query writing and optimization — Intermediate techniques",
    color: "#10B981",
    link: "/certificates/sql_intermediate certificate.pdf",
  },
  {
    id: "java-programming",
    title: "Java Programming Certificate",
    issuer: "Apna College",
    grade: "Completed",
    description: "Core Java fundamentals, Data Structures & Algorithms, and OOP principles",
    color: "#EF4444",
    link: "/certificates/Alpha (DSA with Java) - Apna College.pdf",
  },
  {
    id: "generative-ai",
    title: "Introduction to Generative AI Studio",
    issuer: "Simplilearn | Google Cloud",
    grade: "Completed",
    description: "Generative AI concepts and Google Cloud Studio tooling",
    color: "#06B6D4",
    link: "/certificates/Introduction To Generative AI.pdf",
  },
  {
    id: "machine-learning",
    title: "Introduction to Machine Learning",
    issuer: "Coursera",
    grade: "Expected Aug 2026",
    description: "Scikit-learn, model evaluation, feature engineering",
    color: "#EC4899",
    link: null,
  },
];

export const STATS = [
  { value: "85%", label: "Model Accuracy", sub: "Churn Prediction" },
  { value: "100K+", label: "Rows Processed", sub: "Retail Analytics" },
  { value: "40%", label: "Faster Prep", sub: "SQL Optimization" },
  { value: "500+", label: "Students Reached", sub: "Technical Workshops" },
];

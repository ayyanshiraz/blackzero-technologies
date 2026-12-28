import type { Metadata } from "next";
import DataAnalyticsClient from "../../../components/DataAnalyticsClient";

export const metadata: Metadata = {
  title:
    "Data Analytics | BlackZero Technologies - BI Dashboards, Automations, Python & Business Consultancy",
  description:
    "Data Analytics, Dashboard Building, Automations, Excel / Sheetbots, Big Data Handling, Software Development Life Cycle, Database Systems, Python Programming, Research Analysis, Econometrics, Advanced Data Analysis, Decision Making For Businesses, and Business Consultancy.",
  keywords: [
    "Data Analytics",
    "Dashboard Building",
    "Automations",
    "Excel Sheetbots",
    "Big Data Handling",
    "Software Development Life Cycle",
    "Database Systems",
    "Python Programming",
    "Research Analysis",
    "Econometrics",
    "Advanced Data Analysis",
    "Decision Making For Businesses",
    "Business Consultancy",
    "BlackZero Technologies",
  ],
  openGraph: {
    title: "Data Analytics | BlackZero Technologies",
    description:
      "Transform fragmented operational databases into real-time executive decision engines, automated workflows, and econometric models.",
    url: "https://www.blackzero.org/services/data-analytics",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/services/data-analytics",
  },
};

export interface DataAnalyticsServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  capabilities: string[];
  imageSrc: string;
  imageAlt: string;
}

const DATA_ANALYTICS_SERVICES: DataAnalyticsServiceItem[] = [
  {
    id: "data-analytics",
    index: "01",
    title: "Data Analytics",
    description:
      "End-to-end collection, cleaning, modeling, and interpretation of operational data to uncover revenue trends, cost leakages, and performance bottlenecks across your organization.",
    capabilities: [
      "KPI Tracking",
      "Data Cleaning",
      "Trend Analysis",
      "Executive Reporting",
    ],
    imageSrc: "/services/data-analytics/data-analytics.webp",
    imageAlt: "Data Analytics workspace and operational metrics overview",
  },
  {
    id: "dashboard-building",
    index: "02",
    title: "Dashboard Building",
    description:
      "Interactive, real-time executive BI dashboards in Power BI, Tableau, Looker, and custom web apps that unify sales, finance, inventory, and operations into a single live view.",
    capabilities: [
      "Power BI & Tableau",
      "Live KPI Views",
      "Custom Web BI",
      "Drill-Down Filters",
    ],
    imageSrc: "/services/data-analytics/dashboard-building.webp",
    imageAlt: "Interactive executive BI dashboard interface",
  },
  {
    id: "automations",
    index: "03",
    title: "Automations",
    description:
      "Automated ETL pipelines, scheduled report distribution, and cross-app workflow triggers that eliminate repetitive manual spreadsheets and keep every department synchronized.",
    capabilities: [
      "ETL Pipelines",
      "Scheduled Reports",
      "Workflow Triggers",
      "API Sync",
    ],
    imageSrc: "/services/data-analytics/automations.webp",
    imageAlt: "Automated data pipelines and workflow triggers",
  },
  {
    id: "excel-sheetbots",
    index: "04",
    title: "Excel / Sheetbots",
    description:
      "Custom Excel VBA macros, Power Query models, and Google Sheets Apps Script bots that automate reconciliations, invoice parsing, dashboards, and daily alerts directly inside your spreadsheets.",
    capabilities: [
      "Excel VBA & Macros",
      "Power Query",
      "Google Apps Script",
      "Automated Alerts",
    ],
    imageSrc: "/services/data-analytics/excel-sheetbots.webp",
    imageAlt: "Excel and Google Sheets automation bots",
  },
  {
    id: "big-data-handling",
    index: "05",
    title: "Big Data Handling",
    description:
      "Scalable ingestion, partitioning, and processing pipelines built for high-volume datasets using distributed storage, cloud data warehouses, and optimized query engines.",
    capabilities: [
      "Cloud Warehouses",
      "High-Volume Ingestion",
      "Data Partitioning",
      "Query Optimization",
    ],
    imageSrc: "/services/data-analytics/big-data-handling.webp",
    imageAlt: "Big data processing and cloud warehouse architecture",
  },
  {
    id: "software-development-life-cycle",
    index: "06",
    title: "Software Development Life Cycle",
    description:
      "Structured requirements gathering, system design, agile engineering, QA testing, deployment, and post-launch maintenance for reliable data platforms and internal software tools.",
    capabilities: [
      "Requirements & Design",
      "Agile Engineering",
      "QA & Testing",
      "CI/CD Deployment",
    ],
    imageSrc: "/services/data-analytics/sdlc.webp",
    imageAlt: "Software Development Life Cycle stages and workflow",
  },
  {
    id: "database-systems",
    index: "07",
    title: "Database Systems",
    description:
      "Relational and NoSQL database architecture, schema normalization, indexing, migrations, and backup strategies in PostgreSQL, MySQL, SQL Server, and MongoDB.",
    capabilities: [
      "PostgreSQL & SQL",
      "Schema Design",
      "Indexing & Tuning",
      "Backup & Recovery",
    ],
    imageSrc: "/services/data-analytics/database-systems.webp",
    imageAlt: "Relational and NoSQL database systems architecture",
  },
  {
    id: "python-programming",
    index: "08",
    title: "Python Programming",
    description:
      "Production-grade Python scripts, data processing services, web scrapers, and API backends built with Pandas, NumPy, Polars, FastAPI, and automated testing.",
    capabilities: [
      "Pandas & NumPy",
      "FastAPI Backends",
      "Data Scripts",
      "Web Scraping",
    ],
    imageSrc: "/services/data-analytics/python-programming.webp",
    imageAlt: "Python programming and data processing code",
  },
  {
    id: "research-analysis",
    index: "09",
    title: "Research Analysis",
    description:
      "Rigorous quantitative and qualitative market, industry, and academic research featuring structured survey design, literature synthesis, and publication-ready analytical reports.",
    capabilities: [
      "Market Research",
      "Survey Analysis",
      "Quantitative Methods",
      "Structured Reports",
    ],
    imageSrc: "/services/data-analytics/research-analysis.webp",
    imageAlt: "Quantitative and qualitative research analysis report",
  },
  {
    id: "econometrics",
    index: "10",
    title: "Econometrics",
    description:
      "Statistical and econometric modeling including time-series forecasting, panel data analysis, regression diagnostics, and causal inference for pricing, demand, and policy decisions.",
    capabilities: [
      "Time-Series Forecasting",
      "Panel Data Models",
      "Causal Inference",
      "Regression Analysis",
    ],
    imageSrc: "/services/data-analytics/econometrics.webp",
    imageAlt: "Econometric modeling and time-series forecasting",
  },
  {
    id: "advanced-data-analysis",
    index: "11",
    title: "Advanced Data Analysis",
    description:
      "Multivariate statistics, customer segmentation, cohort analysis, anomaly detection, and predictive modeling to extract deeper operational intelligence from complex datasets.",
    capabilities: [
      "Cohort Analysis",
      "Segmentation",
      "Anomaly Detection",
      "Predictive Modeling",
    ],
    imageSrc: "/services/data-analytics/advanced-data-analysis.webp",
    imageAlt: "Advanced statistical and predictive data analysis",
  },
  {
    id: "decision-making-for-businesses",
    index: "12",
    title: "Decision Making For Businesses",
    description:
      "Data-backed scenario modeling, sensitivity analysis, and executive scorecards that turn raw numbers into clear, defensible go/no-go strategic decisions.",
    capabilities: [
      "Scenario Modeling",
      "Sensitivity Analysis",
      "Executive Scorecards",
      "Resource Allocation",
    ],
    imageSrc: "/services/data-analytics/business-decision-making.webp",
    imageAlt: "Executive business decision making scorecards",
  },
  {
    id: "business-consultancy",
    index: "13",
    title: "Business Consultancy",
    description:
      "Hands-on advisory covering digital transformation, operational process audits, pricing strategy, ERP/CRM readiness, and data-driven growth roadmaps tailored to your market.",
    capabilities: [
      "Process Audits",
      "Growth Roadmaps",
      "Pricing Strategy",
      "Digital Transformation",
    ],
    imageSrc: "/services/data-analytics/business-consultancy.webp",
    imageAlt: "Business consultancy and strategic growth roadmap",
  },
];

export default function DataAnalyticsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Data Analytics",
    serviceType: "Data Analytics, Business Intelligence & Consultancy",
    provider: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
      logo: "https://www.blackzero.org/logo.png",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Data Analytics Services",
      itemListElement: DATA_ANALYTICS_SERVICES.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.title,
          description: item.description,
        },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DataAnalyticsClient services={DATA_ANALYTICS_SERVICES} />
    </>
  );
}
import type { Metadata } from "next";
import ApplicationTrackingSystemClient from "../../../components/ApplicationTrackingSystemClient";

export const metadata: Metadata = {
  title: "Application Tracking System (ATS) | BlackZero Technologies",
  description:
    "Streamline job postings, resume screening, interview scheduling, and hiring approvals across HR and department leads with BlackZero ATS.",
  keywords: [
    "Application Tracking System",
    "BlackZero ATS",
    "BZ-ATS-01",
    "Hiring pipeline software",
    "Recruitment management software",
    "Resume screening ATS",
    "HR Tech BlackZero",
  ],
  openGraph: {
    title: "Application Tracking System (BZ-ATS-01) | BlackZero Technologies",
    description:
      "End-to-end hiring and candidate pipeline management built for modern HR teams and department leads.",
    url: "https://products.blackzero.org/application-tracking-system",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://products.blackzero.org/application-tracking-system",
  },
};

export interface AtsFeature {
  id: string;
  code: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface AtsMetric {
  label: string;
  value: string;
  detail: string;
}

const ATS_METRICS: AtsMetric[] = [
  {
    label: "HIRING VELOCITY",
    value: "2.8x",
    detail: "Faster movement from application intake to signed offer",
  },
  {
    label: "SCREENING ACCURACY",
    value: "94%",
    detail: "Structured scorecards keep every interviewer aligned",
  },
  {
    label: "TIME SAVED",
    value: "18 hrs",
    detail: "Average weekly HR admin saved per recruiting team",
  },
  {
    label: "ROLE ACCESS",
    value: "RBAC",
    detail: "Granular permissions for HR, hiring managers, and panelists",
  },
];

const ATS_FEATURES: AtsFeature[] = [
  {
    id: "feat-pipelines",
    code: "MOD // 01",
    title: "Structured Interview Pipelines",
    description:
      "Design repeatable hiring stages for every department—from initial intake and technical screening to executive sign-off—with zero spreadsheet chaos.",
    highlights: [
      "Custom stage templates per role",
      "Drag-ready candidate status tracking",
      "Instant bottleneck visibility",
    ],
  },
  {
    id: "feat-alerts",
    code: "MOD // 02",
    title: "Automated Candidate Status Alerts",
    description:
      "Keep applicants and hiring managers informed automatically whenever a candidate advances, gets shortlisted, or has an interview scheduled.",
    highlights: [
      "Branded email & portal notifications",
      "Panelist feedback reminders",
      "SLA alerts for pending reviews",
    ],
  },
  {
    id: "feat-rbac",
    code: "MOD // 03",
    title: "Role-Based Reviewer Access",
    description:
      "Give HR full visibility while limiting interviewers and department heads strictly to their assigned roles, resumes, and compensation fields.",
    highlights: [
      "Department-level isolation",
      "Blind screening toggle support",
      "Timestamped approval audit logs",
    ],
  },
  {
    id: "feat-analytics",
    code: "MOD // 04",
    title: "Recruitment Analytics & Reports",
    description:
      "Measure time-to-hire, source effectiveness, stage conversion rates, and interviewer response times from one unified HR dashboard.",
    highlights: [
      "Source-to-hire attribution",
      "Exportable CSV & PDF summaries",
      "Open headcount tracking",
    ],
  },
];

export default function ApplicationTrackingSystemPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "BlackZero Application Tracking System (ATS)",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Cloud, Dedicated Hosting",
    url: "https://products.blackzero.org/application-tracking-system",
    provider: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
    },
    description:
      "End-to-end hiring and candidate pipeline software with structured interview stages, automated status alerts, and role-based reviewer access.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ApplicationTrackingSystemClient
        metrics={ATS_METRICS}
        features={ATS_FEATURES}
      />
    </>
  );
}
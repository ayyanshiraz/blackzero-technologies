import type { Metadata } from "next";
import AiAuditorFeaturesClient from "../../../components/AiAuditorFeaturesClient";

export const metadata: Metadata = {
  title:
    "All Features | Ledgerly AI Auditor — Automated Double-Entry & Bank Reconciliation",
  description:
    "Explore every feature of Ledgerly AI Auditor: automated double-entry bookkeeping, AI statement balancing, 97% bank statement matching, instant financial reports, multi-company management, and enterprise security.",
  keywords: [
    "Ledgerly AI Auditor Features",
    "AI Bank Reconciliation",
    "Automated Double-Entry Bookkeeping",
    "AI Statement Balancing",
    "Multi-Company Accounting Software",
    "Financial Reports P&L Balance Sheet",
    "BlackZero Technologies",
  ],
  openGraph: {
    title: "All Features | Ledgerly AI Auditor by BlackZero Technologies",
    description:
      "AI-powered double-entry accounting, bank reconciliation, instant reports, and multi-company control under one login.",
    url: "https://www.blackzero.org/ai-auditor/features",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/ai-auditor/features",
  },
};

export interface AuditorFeatureCard {
  title: string;
  description: string;
  badge?: string;
}

export interface AuditorFeatureCategory {
  id: string;
  navLabel: string;
  heading: string;
  cards: AuditorFeatureCard[];
}

const AUDITOR_FEATURE_CATEGORIES: AuditorFeatureCategory[] = [
  {
    id: "core-accounting",
    navLabel: "Core accounting & double-entry",
    heading: "Save time on every entry",
    cards: [
      {
        title: "Automated Double-Entry Bookkeeping",
        description:
          "Every transaction enforces matching debits and credits automatically. If a journal entry does not balance, Ledgerly prevents saving—eliminating manual accounting errors before they enter your ledger.",
        badge: "AI verified before saving",
      },
      {
        title: "Customizable Chart of Accounts",
        description:
          "Set up all your accounts—assets, liabilities, equity, revenue, and expenses—in a clean structure tailored to your business, or launch in under 10 minutes with ready-made industry templates.",
      },
      {
        title: "Multi-Line Journal Entries & Reversals",
        description:
          "Add multiple debit and credit lines per transaction, attach vendor bills or receipts directly, and reverse any posted entry cleanly with a single click if an adjustment is needed.",
      },
      {
        title: "Fiscal Period Locking",
        description:
          "Close monthly, quarterly, or annual financial periods with one click. Once locked, historical entries cannot be altered—protecting closed books from accidental edits or tampering.",
      },
    ],
  },
  {
    id: "ai-engine",
    navLabel: "AI engine & statement balancing",
    heading: "AI built in from day one",
    cards: [
      {
        title: "Flagship AI Statement Balancing",
        description:
          "Scans every journal entry in real time, pinpoints the exact entry causing a debit/credit imbalance, explains what went wrong in plain language, and applies the correcting entry in one click.",
        badge: "Flagship AI Feature",
      },
      {
        title: "Pattern Learning & Account Suggestions",
        description:
          "Ledgerly studies how your business records recurring transactions—recognizing vendors, typical amounts, and accounts to suggest the right journal entries as you type.",
      },
      {
        title: "Ask Your Data in Plain English",
        description:
          'Query your live ledger conversationally—such as "show me all expenses over PKR 50,000 this month"—and get instant, accurate answers with zero formulas, filters, or technical skills.',
      },
      {
        title: "Real-Time Anomaly & Duplicate Alerts",
        description:
          "Continuously monitors incoming entries to flag duplicate postings, unusual spending spikes, or transactions recorded outside normal business hours before they become audit issues.",
      },
    ],
  },
  {
    id: "bank-reconciliation",
    navLabel: "Bank reconciliation",
    heading: "Reconcile banks in minutes",
    cards: [
      {
        title: "CSV & PDF Bank Statement Import",
        description:
          "Upload raw bank statement CSVs or PDFs directly into Ledgerly. The AI parses vendor descriptions, transaction dates, and amounts automatically without manual spreadsheet formatting.",
      },
      {
        title: "97% Auto-Matched Statement Lines",
        description:
          "AI cross-references every imported bank line against your journal entries with 97% confidence—automatically pairing matching records so hours of line-by-line checking take minutes.",
        badge: "97% AI Confidence",
      },
      {
        title: "Smart Auto-Categorisation",
        description:
          "Imported transactions are automatically mapped to the right account in your Chart of Accounts based on vendor history and transaction context—no manual sorting required.",
      },
      {
        title: "Exception Flagging & Reconciliation Lock",
        description:
          "Only the 3–5% of unmatched lines are flagged with a clear reason explaining what to review. Once verified, approve and lock the reconciliation with a zero-difference audit trail.",
      },
    ],
  },
  {
    id: "financial-reports",
    navLabel: "Financial reports & narration",
    heading: "Instant financial visibility",
    cards: [
      {
        title: "Profit & Loss Statement (P&L)",
        description:
          "Track total revenue, operating expenses, net profit, and profit margins across any custom date range—pulled live from your verified double-entry journals.",
      },
      {
        title: "Balance Sheet & Trial Balance",
        description:
          "Inspect a real-time snapshot of assets, liabilities, and equity alongside a complete Trial Balance verifying that all account balances align before period close.",
      },
      {
        title: "Cash Flow Tracking",
        description:
          "Monitor exact cash inflows and outflows across operating periods so leadership always has clear visibility into liquidity and working capital.",
      },
      {
        title: "AI Plain-English Report Narration",
        description:
          "Every financial report includes an AI-generated executive summary highlighting revenue growth, top expense drivers, and cost variances so anyone can read the numbers.",
        badge: "AI Report Narration",
      },
    ],
  },
  {
    id: "multi-company",
    navLabel: "Multi-company management",
    heading: "Multiple companies, one login",
    cards: [
      {
        title: "Manage Up to 8 Companies Under One Account",
        description:
          "Built for business owners with multiple ventures and CA firms managing multiple clients—switch between up to 8 companies in one click with zero extra logins.",
        badge: "8 Companies Per Account",
      },
      {
        title: "100% Database-Level Data Isolation",
        description:
          "Every company maintains completely separate Charts of Accounts, journals, bank statements, and financial reports. Data never mixes between entities—by architecture, not just policy.",
      },
      {
        title: "Per-Company Team Assignments",
        description:
          "Assign specific accountants, managers, or external auditors to individual companies. Staff assigned to Company A cannot view Company B unless explicitly granted access.",
      },
      {
        title: "Unified Executive Switching",
        description:
          "View and jump across all connected organizations from a single master dashboard without logging out or juggling separate credentials.",
      },
    ],
  },
  {
    id: "team-access",
    navLabel: "Team & role-based access",
    heading: "Controlled team governance",
    cards: [
      {
        title: "Four Granular Role Levels",
        description:
          "Assign Super Admin, Company Admin, Accountant, or Viewer/Auditor roles so every team member gets the exact permissions required for their responsibilities—nothing more.",
      },
      {
        title: "Read-Only External Auditor Access",
        description:
          "Grant external auditors, investors, or board members dedicated read-only access to inspect journals, attachments, and reports without any risk of altering live books.",
      },
      {
        title: "Immutable Timestamped Audit Trail",
        description:
          "Every action—who created an entry, who modified it, who approved it, and when—is permanently logged in chronological order for complete audit readiness.",
      },
      {
        title: "Approval Workflows & Segregation of Duties",
        description:
          "Accountants record daily entries and reconciliations while Company Admins review, approve journal entries, and lock closed fiscal periods.",
      },
    ],
  },
  {
    id: "security-stack",
    navLabel: "Security & cloud architecture",
    heading: "Enterprise security & speed",
    cards: [
      {
        title: "Encrypted Cloudflare R2 Document Storage",
        description:
          "Invoices, bank statements, and scanned receipts are stored securely on Cloudflare R2—encrypted at rest with fast global retrieval and zero egress bottlenecks.",
      },
      {
        title: "Bcrypt Hashing & NextAuth Sessions",
        description:
          "Passwords are never stored as plain text, protected with 12-round bcrypt hashing and battle-tested NextAuth session management out of the box.",
      },
      {
        title: "Serverless Neon PostgreSQL & Drizzle ORM",
        description:
          "Backed by auto-scaling Neon PostgreSQL and type-safe Drizzle ORM queries for zero-downtime availability and strict transactional integrity.",
      },
      {
        title: "Global Edge Hosting on Vercel",
        description:
          "Powered by Next.js 14 on Vercel's global edge network for sub-second page loads on desktop, tablet, or mobile with automatic zero-downtime updates.",
      },
    ],
  },
  {
    id: "how-it-works",
    navLabel: "6-step setup & audit workflow",
    heading: "From setup to audit-ready",
    cards: [
      {
        title: "1. Set up your company",
        description:
          "Enter your company name and details. Create your chart of accounts—or use our ready-made template for your industry. Done in under 10 minutes.",
        badge: "Step 01",
      },
      {
        title: "2. Invite your team",
        description:
          "Add accountants, managers and auditors. Assign each person their role. Everyone gets access to only what they should see.",
        badge: "Step 02",
      },
      {
        title: "3. Record transactions",
        description:
          "Post journal entries daily or in bulk. AI suggests the right accounts. The system checks every entry balances before saving.",
        badge: "Step 03",
      },
      {
        title: "4. Match your bank statement",
        description:
          "Upload your bank statement. AI matches each line to its journal entry automatically. Review the 5% that need a human eye.",
        badge: "Step 04",
      },
      {
        title: "5. Run your reports",
        description:
          "Generate P&L, balance sheet, trial balance and cash flow in one click. AI adds a plain-English summary so management can read it without an accounting degree.",
        badge: "Step 05",
      },
      {
        title: "6. Close the period & audit",
        description:
          "Lock the period so no one can change old entries. Hand your auditor read-only access. Everything they need is there—journal by journal, with a full trail of who posted what.",
        badge: "Step 06",
      },
    ],
  },
];

export default function AiAuditorFeaturesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Ledgerly AI Auditor — Complete Feature Directory",
    description:
      "Full list of accounting, AI bank reconciliation, statement balancing, reporting, multi-company, and security features in Ledgerly AI Auditor.",
    url: "https://www.blackzero.org/ai-auditor/features",
    publisher: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AiAuditorFeaturesClient categories={AUDITOR_FEATURE_CATEGORIES} />
    </>
  );
}
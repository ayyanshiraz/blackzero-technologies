import type { Metadata } from "next";
import ErpClient from "../../../components/ErpClient";

export const metadata: Metadata = {
  title:
    "BlackZero ERP | Unified Enterprise Resource Planning, Inventory & Ledgers",
  description:
    "BlackZero ERP unifies Setup, Accounts, Selling, Buying, Stock, Manufacturing, Projects, Assets, and Quality in one synchronized enterprise platform.",
  keywords: [
    "BlackZero ERP",
    "Enterprise Resource Planning",
    "BOM Production Control",
    "Inventory and Stock Management",
    "Chart of Accounts ERP",
    "Multi-Warehouse ERP",
    "Manufacturing ERP Software",
  ],
  openGraph: {
    title: "BlackZero ERP | Enterprise Resource Planning Platform",
    description:
      "Unify Setup, Accounts, Selling, Buying, Stock, Manufacturing, Projects, Assets, and Quality with real-time cross-module sync.",
    url: "https://www.blackzero.org/products/erp",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/products/erp",
  },
};

export interface ErpAppTile {
  id: string;
  anchorId: string;
  title: string;
  subtitle: string;
  accentColor: string;
}

export interface ErpModuleGroup {
  groupTitle: string;
  items: string[];
}

export interface ErpModuleItem {
  id: string;
  anchorId: string;
  code: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  groups: ErpModuleGroup[];
  metricLabel: string;
  metricValue: string;
}

export interface ErpWorkflowStep {
  step: string;
  stage: string;
  title: string;
  detail: string;
  linkedModule: string;
}

export interface ErpComparisonRow {
  capability: string;
  legacyErp: string;
  blackzeroErp: string;
}

export interface ErpFaqItem {
  id: string;
  question: string;
  answer: string;
}

const ERP_APP_TILES: ErpAppTile[] = [
  {
    id: "tile-accounts",
    anchorId: "accounts",
    title: "Accounts",
    subtitle: "Ledgers & Taxes",
    accentColor: "#169873",
  },
  {
    id: "tile-selling",
    anchorId: "selling",
    title: "Selling",
    subtitle: "Quotations & POS",
    accentColor: "#ff4f00",
  },
  {
    id: "tile-buying",
    anchorId: "buying",
    title: "Buying",
    subtitle: "RFQ & Purchase Orders",
    accentColor: "#1FA2E8",
  },
  {
    id: "tile-stock",
    anchorId: "inventory",
    title: "Stock",
    subtitle: "Warehouses & Batches",
    accentColor: "#F9B84A",
  },
  {
    id: "tile-manufacturing",
    anchorId: "production",
    title: "Manufacturing",
    subtitle: "BOM & Work Orders",
    accentColor: "#2CC5B4",
  },
  {
    id: "tile-projects",
    anchorId: "projects",
    title: "Projects",
    subtitle: "Tasks & Timesheets",
    accentColor: "#ff4f00",
  },
  {
    id: "tile-assets",
    anchorId: "assets",
    title: "Assets",
    subtitle: "Fixed Register & Value",
    accentColor: "#001845",
  },
  {
    id: "tile-quality",
    anchorId: "quality",
    title: "Quality",
    subtitle: "Inspections & CAPA",
    accentColor: "#169873",
  },
  {
    id: "tile-hr",
    anchorId: "hr",
    title: "HR",
    subtitle: "People & Attendance",
    accentColor: "#1FA2E8",
  },
  {
    id: "tile-payroll",
    anchorId: "payroll",
    title: "PayRoll",
    subtitle: "Salaries & Runs",
    accentColor: "#169873",
  },
  {
    id: "tile-performance",
    anchorId: "performance",
    title: "Performance",
    subtitle: "KPIs & Reviews",
    accentColor: "#F9B84A",
  },
  {
    id: "tile-tenure",
    anchorId: "tenure",
    title: "Tenure",
    subtitle: "Milestones & Lifecycle",
    accentColor: "#2CC5B4",
  },
  {
    id: "tile-recruitment",
    anchorId: "recruitment",
    title: "Recruitment",
    subtitle: "Hiring & Onboarding",
    accentColor: "#ff4f00",
  },
  {
    id: "tile-tax-benefits",
    anchorId: "tax-benefits",
    title: "Tax & Benefits",
    subtitle: "Compliance & Perks",
    accentColor: "#001845",
  },
  {
    id: "tile-expenses",
    anchorId: "expenses",
    title: "Expenses",
    subtitle: "Claims & Reimbursements",
    accentColor: "#F9B84A",
  },
];

const ERP_MODULES: ErpModuleItem[] = [
  {
    id: "mod-setup",
    anchorId: "setup",
    code: "MOD // 01-SETUP",
    index: "01",
    title: "Setup & Governance",
    subtitle: "Company Hierarchy, Role Permissions, Printing, Email & Data Controls",
    description:
      "Configure multi-branch company structures, granular role-based access controls, custom print formats, automated email digests, bulk data imports, and system-wide defaults from one central console.",
    groups: [
      {
        groupTitle: "Organization & Access",
        items: [
          "Company, Branch & Department",
          "Designation & Holiday List",
          "Users, Role & User Permissions",
          "Authorization Rules",
        ],
      },
      {
        groupTitle: "Printing, Email & Data",
        items: [
          "Letter Head, Print Format & Print Settings",
          "Email Account, Email Template & Digest",
          "Data Import, Rename Tool & Bulk Transaction Log",
          "Integrations, Call Logs & System Settings",
        ],
      },
    ],
    metricLabel: "ACCESS & GOVERNANCE",
    metricValue: "100% RBAC CONTROL",
  },
  {
    id: "mod-accounts",
    anchorId: "accounts",
    code: "MOD // 02-ACCOUNTS",
    index: "02",
    title: "Accounts & Financial Ledgers",
    subtitle: "Chart of Accounts, Invoicing, Banking, Tax Templates & Budgeting",
    description:
      "Automate double-entry accounting across Sales Invoices, Purchase Invoices, Payment Entries, and Journal Entries with real-time General Ledger, Trial Balance, Profit and Loss, Balance Sheet, and Cash Flow statements.",
    groups: [
      {
        groupTitle: "Core Accounting & Reports",
        items: [
          "Chart of Accounts, Sales & Purchase Invoice",
          "Payment Entry & Journal Entry",
          "General Ledger, Trial Balance & Party Ledger",
          "Profit and Loss, Balance Sheet & Cash Flow",
          "Consolidated Report & Profitability Analysis",
        ],
      },
      {
        groupTitle: "Banking, Taxes & Budgeting",
        items: [
          "Accounts Receivable & Accounts Payable",
          "Bank Account & Bank Clearance",
          "Sales Tax, Purchase Tax & Withholding Rules",
          "Budget, Cost Center Allocation & Variance",
          "Fiscal Year, Currency Exchange & Payment Terms",
        ],
      },
    ],
    metricLabel: "MONTH-END CLOSE",
    metricValue: "3X FASTER",
  },
  {
    id: "mod-selling",
    anchorId: "selling",
    code: "MOD // 03-SELLING",
    index: "03",
    title: "Selling & Point of Sale",
    subtitle: "Customers, Quotations, Sales Orders, Delivery Notes & POS Billing",
    description:
      "Manage the entire order-to-cash cycle from customer price lists and quotations to confirmed sales orders, delivery notes, POS retail invoices, and real-time gross profit analytics.",
    groups: [
      {
        groupTitle: "Sales Pipeline & Fulfillment",
        items: [
          "Customer, Quotation & Sales Order",
          "Delivery Note & Sales Invoice",
          "Item, Price List & Pricing Rules",
          "POS Profile & POS Invoice",
        ],
      },
      {
        groupTitle: "Sales Reports & Setup",
        items: [
          "Sales Analytics & Sales Register",
          "Accounts Receivable & Receivable Summary",
          "Gross Profit Analysis",
          "Customer Group, Territory & Sales Person",
        ],
      },
    ],
    metricLabel: "QUOTE-TO-CASH",
    metricValue: "+44% VELOCITY",
  },
  {
    id: "mod-buying",
    anchorId: "buying",
    code: "MOD // 04-BUYING",
    index: "04",
    title: "Buying & Procurement",
    subtitle: "Suppliers, Material Requests, RFQs, Purchase Orders & Receipts",
    description:
      "Control enterprise procurement from Material Requests and Supplier Quotations through approved Purchase Orders, Purchase Receipts, Purchase Invoices, and Supplier Scorecards.",
    groups: [
      {
        groupTitle: "Procurement Workflow",
        items: [
          "Supplier, Material Request & Request for Quotation",
          "Supplier Quotation & Purchase Order",
          "Purchase Receipt & Purchase Invoice",
          "Item, Item Group & Supplier Price List",
        ],
      },
      {
        groupTitle: "Purchase & Supplier Reports",
        items: [
          "Purchase Analytics & Purchase Order Analysis",
          "Purchase Register & Item-wise Purchase History",
          "Requested, Received & Billed Items Tracking",
          "Accounts Payable, Supplier Ledger & Scorecard",
        ],
      },
    ],
    metricLabel: "PROCUREMENT CYCLE",
    metricValue: "-62% LEAD TIME",
  },
  {
    id: "mod-inventory",
    anchorId: "inventory",
    code: "MOD // 05-STOCK",
    index: "05",
    title: "Stock & Warehouse Management",
    subtitle: "Multi-Warehouse Stock Entries, Reconciliation, Serial/Batch & Pick Lists",
    description:
      "Track real-time stock balances across warehouses with Stock Entries, Stock Reconciliation, Pick Lists, Landed Cost Vouchers, Quality Inspections, Packing Slips, and Serial & Batch bundles.",
    groups: [
      {
        groupTitle: "Warehouse Operations & Tools",
        items: [
          "Item, Warehouse & Material Request",
          "Stock Entry & Stock Reconciliation",
          "Purchase Receipt & Delivery Note",
          "Pick List, Landed Cost Voucher & Packing Slip",
        ],
      },
      {
        groupTitle: "Stock Reports & Traceability",
        items: [
          "Stock Ledger, Stock Balance & Projected Qty",
          "Stock Ageing & Stock Analytics",
          "Serial No, Batch No & Serial/Batch Bundle",
          "Item Variant, Attributes, Brand & UOM Setup",
        ],
      },
    ],
    metricLabel: "STOCK ACCURACY",
    metricValue: "99.8% PRECISION",
  },
  {
    id: "mod-production",
    anchorId: "production",
    code: "MOD // 06-MANUFACTURING",
    index: "06",
    title: "Manufacturing & BOM Control",
    subtitle: "Multi-Level BOM, Production Plans, Work Orders, Job Cards & Subcontracting",
    description:
      "Plan and run shop-floor production with nested Bills of Materials, Raw Material Requisitions, Production Plans, Work Orders, Job Cards, Workstations, Routings, and Subcontracting.",
    groups: [
      {
        groupTitle: "Shop-Floor Execution",
        items: [
          "BOM, BOM Creator & BOM Update Tool",
          "Raw Material Requisition & Production Plan",
          "Work Order, Job Card & Production Entry",
          "Workstation, Operation, Routing & Plant Floor",
        ],
      },
      {
        groupTitle: "Subcontracting & Production Reports",
        items: [
          "Subcontracting Order, Receipt & BOM",
          "Production Analytics & Work Order Summary",
          "Job Card Summary & Production Cost Reconciliation",
          "Material Requirements & Downtime Entry",
        ],
      },
    ],
    metricLabel: "SHOP-FLOOR VISIBILITY",
    metricValue: "100% REAL-TIME",
  },
  {
    id: "mod-projects",
    anchorId: "projects",
    code: "MOD // 07-PROJECTS",
    index: "07",
    title: "Projects & Timesheets",
    subtitle: "Project Planning, Task Breakdown, Billable Timesheets & Cost Tracking",
    description:
      "Deliver client installations and internal initiatives on schedule by breaking projects into tasks, logging billable timesheets, tracking project-wise stock, and reusing project templates.",
    groups: [
      {
        groupTitle: "Project Execution & Billing",
        items: [
          "Project, Task & Project Template",
          "Timesheet & Activity Type / Activity Cost",
          "Project Update & Milestone Tracking",
          "Project Type & Task Type Configuration",
        ],
      },
      {
        groupTitle: "Project Analytics",
        items: [
          "Project Summary & Open Progress Analytics",
          "Timesheet Billing Summary",
          "Daily Timesheet Summary",
          "Delayed Tasks & Project-wise Stock Tracking",
        ],
      },
    ],
    metricLabel: "ON-TIME DELIVERY",
    metricValue: "+36% EFFICIENCY",
  },
  {
    id: "mod-assets",
    anchorId: "assets",
    code: "MOD // 08-ASSETS",
    index: "08",
    title: "Fixed Assets & Maintenance",
    subtitle: "Asset Register, Depreciation Schedules, Value Adjustments & Upkeep",
    description:
      "Track everything your business owns—from machinery and vehicles to IT hardware—with automated Depreciation Schedules, Asset Movements, Capitalization, Value Adjustments, and Maintenance Logs.",
    groups: [
      {
        groupTitle: "Lifecycle & Valuation",
        items: [
          "Asset, Asset Category & Location",
          "Fixed Asset Register & Depreciation Schedule",
          "Asset Movement & Custodian Assignment",
          "Asset Capitalization & Asset Value Adjustment",
        ],
      },
      {
        groupTitle: "Maintenance & Asset Reports",
        items: [
          "Asset Maintenance & Maintenance Log",
          "Asset Repair & Asset Maintenance Team",
          "Asset Depreciation Ledger",
          "Asset Depreciations and Balances & Activity",
        ],
      },
    ],
    metricLabel: "ASSET AUDIT TRAIL",
    metricValue: "ZERO GAPS",
  },
  {
    id: "mod-quality",
    anchorId: "quality",
    code: "MOD // 09-QUALITY",
    index: "09",
    title: "Quality Management",
    subtitle: "Quality Goals, Inspection Procedures, Non-Conformance & Corrective Actions",
    description:
      "Keep product and operational quality in check with measurable Quality Goals, SOP Procedures, incoming/outgoing Quality Inspections, Non-Conformance tracking, and Quality Reviews.",
    groups: [
      {
        groupTitle: "Quality Assurance & Actions",
        items: [
          "Quality Goal & Quality Procedure",
          "Quality Inspection & Inspection Templates",
          "Non Conformance & Quality Action",
          "Quality Review & Quality Meetings",
        ],
      },
      {
        groupTitle: "Feedback & Preventive Maintenance",
        items: [
          "Quality Inspection Summary Report",
          "Quality Feedback & Feedback Templates",
          "Maintenance Schedule & Maintenance Visit",
          "Supplier & In-Process Defect Tracking",
        ],
      },
    ],
    metricLabel: "DEFECT REDUCTION",
    metricValue: "-78% REWORK",
  },
];

const ERP_WORKFLOW_STEPS: ErpWorkflowStep[] = [
  {
    step: "STEP 01",
    stage: "BUYING & STOCK",
    title: "Material Request & Purchase Receipt",
    detail:
      "Low-stock triggers or MRP generate Material Requests, route Supplier Quotations and Purchase Orders, and post Purchase Receipts into warehouse stock.",
    linkedModule: "Buying & Stock",
  },
  {
    step: "STEP 02",
    stage: "MANUFACTURING",
    title: "BOM, Work Order & Job Cards",
    detail:
      "Production plans reserve raw materials per multi-level BOM, track workstation Job Cards, and transfer finished assemblies into dispatch.",
    linkedModule: "Manufacturing & Quality",
  },
  {
    step: "STEP 03",
    stage: "SELLING & POS",
    title: "Quotation, Sales Order & Delivery Note",
    detail:
      "Sales teams convert approved Quotations into Sales Orders, fulfill shipments via Delivery Notes, or process instant retail POS Invoices.",
    linkedModule: "Selling & Projects",
  },
  {
    step: "STEP 04",
    stage: "ACCOUNTS",
    title: "Automated General Ledger & Statements",
    detail:
      "Every invoice, receipt, stock movement, and asset depreciation entry posts directly to your Chart of Accounts, Trial Balance, and P&L.",
    linkedModule: "Accounts & Assets",
  },
];

const ERP_COMPARISON_ROWS: ErpComparisonRow[] = [
  {
    capability: "All-in-One Module Coverage",
    legacyErp: "Separate expensive add-ons for Manufacturing, Assets, Quality, and POS",
    blackzeroErp: "All 9 core suites included in one unified database with zero add-on tax",
  },
  {
    capability: "Licensing & User Scaling",
    legacyErp: "Expensive per-user seat fees that penalize plant-wide adoption",
    blackzeroErp: "Zero per-seat fees across office, warehouse, and shop-floor roles",
  },
  {
    capability: "Accounting & Tax Automation",
    legacyErp: "Delayed batch imports and manual journal reconciliations",
    blackzeroErp: "Real-time double-entry postings for every stock, sales, and purchase event",
  },
  {
    capability: "Manufacturing & Subcontracting",
    legacyErp: "Rigid single-level BOMs with disconnected shop-floor tracking",
    blackzeroErp: "Multi-level BOMs, Work Orders, Job Cards, Routings, and Subcontracting",
  },
  {
    capability: "AI Compliance & Audit Readiness",
    legacyErp: "Retrospective manual sampling at quarter-end",
    blackzeroErp: "Native sync with BlackZero AI Auditor for continuous anomaly checks",
  },
];

const ERP_FAQS: ErpFaqItem[] = [
  {
    id: "erp-faq-01",
    question: "Which modules are included inside BlackZero ERP?",
    answer:
      "BlackZero ERP includes nine fully integrated modules: Setup & Governance, Accounts & Ledgers, Selling & POS, Buying & Procurement, Stock & Warehouses, Manufacturing & BOM, Projects & Timesheets, Fixed Assets, and Quality Management.",
  },
  {
    id: "erp-faq-02",
    question: "How does BlackZero ERP connect with CRM and AI Auditor?",
    answer:
      "All BlackZero platforms share a unified data architecture. Confirmed deals in BlackZero CRM automatically reserve inventory or trigger production orders in ERP, while BlackZero AI Auditor continuously verifies every purchase order, receipt, and vendor invoice.",
  },
  {
    id: "erp-faq-03",
    question: "Can we migrate existing inventory, vendor, and ledger balances without downtime?",
    answer:
      "Yes. Using our built-in Data Import tools and guided opening-balance setup, our engineering team migrates your Chart of Accounts, items, warehouses, customers, and suppliers with zero operational disruption.",
  },
  {
    id: "erp-faq-04",
    question: "What deployment options are available for enterprise security?",
    answer:
      "BlackZero ERP can be deployed on dedicated cloud infrastructure with encrypted backups and 99.9% uptime SLA, or hosted within your private VPC / on-premise environment for strict data residency compliance.",
  },
];

export default function ErpPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "BlackZero ERP",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Cloud, On-Premise",
    url: "https://www.blackzero.org/erp",
    provider: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
    },
    description:
      "Enterprise Resource Planning software unifying Setup, Accounts, Selling, Buying, Stock, Manufacturing, Projects, Assets, and Quality.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ErpClient
        appTiles={ERP_APP_TILES}
        modules={ERP_MODULES}
        workflowSteps={ERP_WORKFLOW_STEPS}
        comparisonRows={ERP_COMPARISON_ROWS}
        faqs={ERP_FAQS}
      />
    </>
  );
}
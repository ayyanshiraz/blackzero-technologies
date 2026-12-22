"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

interface FooterLinkItem {
  label: string;
  href: string;
  badge?: "NEW" | "TRENDING" | "LIVE";
}

interface FooterCategory {
  id: string;
  title: string;
  href?: string;
  items: FooterLinkItem[];
}

interface FooterColumn {
  id: string;
  categories: FooterCategory[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    id: "col-erp",
    categories: [
      {
        id: "erp-suite",
        title: "Enterprise Resource Planning",
        href: "/erp",
        items: [
          { label: "ERP Overview", href: "/erp", badge: "LIVE" },
          { label: "Demand & Procurement", href: "/erp#procurement" },
          { label: "Inventory & GRN Management", href: "/erp#inventory" },
          { label: "BOM & Production Control", href: "/erp#production" },
          { label: "Chart of Accounts & Ledgers", href: "/erp#accounts" },
          { label: "HR, Payroll & Gate Pass", href: "/erp#hr-payroll" },
          { label: "Multi-Warehouse Sync", href: "/erp#warehouses", badge: "NEW" },
          { label: "Vendor & Purchase Workflow", href: "/erp#vendors" },
        ],
      },
      {
        id: "platform-core",
        title: "Platform & Architecture",
        items: [
          { label: "Enterprise Cloud Hosting", href: "/platform/cloud" },
          { label: "Role-Based Access Control", href: "/platform/security" },
          { label: "REST & Webhook APIs", href: "/platform/api" },
        ],
      },
    ],
  },
  {
    id: "col-crm",
    categories: [
      {
        id: "crm-suite",
        title: "Customer Relationship Management",
        href: "/crm",
        items: [
          { label: "CRM Overview", href: "/crm", badge: "TRENDING" },
          { label: "Omnichannel Lead Capture", href: "/crm#lead-capture" },
          { label: "Visual Deal Pipeline", href: "/crm#pipeline" },
          { label: "Unified WhatsApp & Email Inbox", href: "/crm#inbox", badge: "NEW" },
          { label: "Automated Follow-Up Sequences", href: "/crm#automation" },
          { label: "Revenue & Quota Forecasting", href: "/crm#forecasting" },
          { label: "SLA & Response Analytics", href: "/crm#analytics" },
        ],
      },
      {
        id: "engagement-models",
        title: "Deployment & Delivery",
        items: [
          { label: "Dedicated Cloud Instance", href: "/deployment/cloud" },
          { label: "On-Premise Enterprise", href: "/deployment/on-premise" },
          { label: "Custom ERP & CRM Integration", href: "/deployment/custom" },
        ],
      },
    ],
  },
  {
    id: "col-auditor",
    categories: [
      {
        id: "auditor-suite",
        title: "AI Auditor Platform",
        href: "/ai-auditor",
        items: [
          { label: "AI Auditor Overview", href: "/ai-auditor", badge: "NEW" },
          { label: "Real-Time Anomaly Detection", href: "/ai-auditor#anomaly" },
          { label: "Automated Invoice Reconciliation", href: "/ai-auditor#reconciliation" },
          { label: "Policy & Tax Compliance Engine", href: "/ai-auditor#compliance" },
          { label: "Transaction Risk Scoring", href: "/ai-auditor#risk-scoring" },
          { label: "Immutable Audit Trail Export", href: "/ai-auditor#audit-trail" },
        ],
      },
      {
        id: "security-governance",
        title: "Security & Compliance",
        items: [
          { label: "End-to-End Data Encryption", href: "/security/encryption" },
          { label: "SOC 2 & ISO Readiness", href: "/security/standards" },
          { label: "Continuous Ledger Monitoring", href: "/security/monitoring" },
        ],
      },
    ],
  },
  {
    id: "col-clearsight",
    categories: [
      {
        id: "clearsight-suite",
        title: "ClearSight Diagnostics",
        href: "/clearsight",
        items: [
          { label: "ClearSight Overview", href: "/clearsight", badge: "NEW" },
          { label: "0.2 mm Display Acuity Calibration", href: "/clearsight#calibration" },
          { label: "Contrast Sensitivity Screening", href: "/clearsight#contrast" },
          { label: "Guided 90-Second Patient Flow", href: "/clearsight#patient-flow" },
          { label: "Instant Diagnostic Reports", href: "/clearsight#reports" },
          { label: "Multi-Clinic Clinical Dashboard", href: "/clearsight#dashboard" },
        ],
      },
      {
        id: "company-resources",
        title: "Company & Support",
        items: [
          { label: "All Products", href: "/#products" },
          { label: "Client Case Studies", href: "/customers" },
          { label: "Technical Documentation", href: "/help" },
          { label: "Request Live Walkthrough", href: "/try-free" },
        ],
      },
    ],
  },
  {
    id: "col-detector",
    categories: [
      {
        id: "detector-suite",
        title: "AI Content Detector",
        href: "/ai-content-detector",
        items: [
          { label: "AI Detector Overview", href: "/ai-content-detector", badge: "NEW" },
          { label: "AI Text Detection", href: "/ai-content-detector#text-detection" },
          { label: "Content Authenticity", href: "/ai-content-detector#authenticity" },
          { label: "Batch Document Scan", href: "/ai-content-detector#batch-scan" },
          { label: "Confidence Scoring", href: "/ai-content-detector#scoring" },
          { label: "Compliance Report Export", href: "/ai-content-detector#reports" },
        ],
      },
    ],
  },
];

const LEGAL_LINKS = [
  { label: "Resources", href: "/help" },
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
];

function PakistanFlagIcon() {
  return (
    <svg
      width="22"
      height="15"
      viewBox="0 0 30 20"
      fill="none"
      aria-label="Pakistan Flag"
      className="shrink-0 rounded-[2px] ring-1 ring-white/25"
    >
      <rect width="30" height="20" fill="#01411C" />
      <rect width="7.5" height="20" fill="#FFFFFF" />
      <circle cx="19.2" cy="10" r="5.6" fill="#FFFFFF" />
      <circle cx="20.7" cy="8.7" r="4.6" fill="#01411C" />
      <polygon
        points="22.4,6.4 23.0,8.1 24.8,8.1 23.3,9.2 23.9,10.9 22.4,9.8 20.9,10.9 21.5,9.2 20.0,8.1 21.8,8.1"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export default function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="footer-font relative overflow-hidden border-t border-white/10 bg-[#001845] text-white"
    >
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@300;400;500;600;700&display=swap");

        .footer-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        @keyframes footerTopBeam {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(300%);
          }
        }

        .animate-footer-beam {
          animation: footerTopBeam 5.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
      `}</style>

      {/* ANIMATED TOP HORIZON BEAM */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] overflow-hidden bg-white/5"
      >
        <div className="animate-footer-beam h-full w-1/3 bg-gradient-to-r from-transparent via-[#FF6858] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1540px] px-5 pt-16 pb-12 sm:px-6 lg:px-8">
        {/* TOP 5-COLUMN PRODUCTS & MODULES MATRIX */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {FOOTER_COLUMNS.map((column, colIdx) => (
            <div
              key={column.id}
              style={{ transitionDelay: `${colIdx * 90}ms` }}
              className={`space-y-9 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                inView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              {column.categories.map((category) => (
                <div key={category.id}>
                  {/* Category Header */}
                  <div className="flex items-center justify-between gap-2">
                    {category.href ? (
                      <Link
                        href={category.href}
                        className="group/cat inline-flex items-center gap-2 text-[19px] font-semibold tracking-[-0.01em] text-white transition-colors hover:text-[#FF6858]"
                      >
                        <span>{category.title}</span>
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.3"
                          className="text-[#FF6858] transition-transform duration-300 group-hover/cat:translate-x-1"
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      </Link>
                    ) : (
                      <h3 className="text-[19px] font-semibold tracking-[-0.01em] text-white">
                        {category.title}
                      </h3>
                    )}
                  </div>

                  {/* Module List with Chevron Icons */}
                  <ul className="mt-4 space-y-2.5 overflow-hidden">
                    {category.items.map((item) => {
                      const itemKey = `${category.id}-${item.label}`;
                      const isDimmed =
                        hoveredItem !== null && hoveredItem !== itemKey;

                      return (
                        <li key={item.label}>
                          <Link
                            href={item.href}
                            onMouseEnter={() => setHoveredItem(itemKey)}
                            onMouseLeave={() => setHoveredItem(null)}
                            className={`group/link inline-flex items-center gap-2 text-[17px] leading-snug transition-all duration-200 ${
                              isDimmed
                                ? "text-white/45"
                                : "text-[#c4cdd9] hover:translate-x-1.5 hover:text-white"
                            }`}
                          >
                            {/* Animated Chevron Icon on Every Module */}
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.4"
                              className="shrink-0 text-[#FF6858]/80 transition-all duration-200 group-hover/link:translate-x-0.5 group-hover/link:text-[#FF6858]"
                            >
                              <path d="M9 6l6 6-6 6" />
                            </svg>

                            <span>{item.label}</span>

                            {item.badge && (
                              <span
                                className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wider ${
                                  item.badge === "TRENDING"
                                    ? "bg-[#FF6858]/20 text-[#FF6858]"
                                    : item.badge === "LIVE"
                                    ? "bg-emerald-400/15 text-emerald-300"
                                    : "bg-sky-400/20 text-sky-300"
                                }`}
                              >
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* MIDDLE BRAND, CONTACT & SOCIAL SECTION */}
        <div
          style={{ transitionDelay: "280ms" }}
          className={`mt-16 border-t border-white/15 pt-12 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left: Contact Details, Head Office & Summary */}
            <div className="max-w-[640px] lg:col-span-7">
              <div className="space-y-3.5 text-[17px] text-white">
                <a
                  href="tel:+923244333267"
                  className="group/contact flex w-fit items-center gap-3.5 transition-colors hover:text-[#FF6858]"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="shrink-0 text-white transition-colors group-hover/contact:text-[#FF6858]"
                  >
                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                  </svg>
                  <span className="tracking-wide">+92 324 4333267</span>
                </a>

                <a
                  href="mailto:info@blackzero.org"
                  className="group/contact flex w-fit items-center gap-3.5 transition-colors hover:text-[#FF6858]"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="shrink-0 text-white transition-colors group-hover/contact:text-[#FF6858]"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M22 7l-10 6L2 7" />
                  </svg>
                  <span className="tracking-wide">info@blackzero.org</span>
                </a>

                {/* Integrated Head Office Coordinate Strip */}
                <div className="group/hq relative mt-2 overflow-hidden rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3.5 transition-all duration-300 hover:border-[#FF6858]/50 hover:bg-white/[0.06]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-[3px] bg-[#FF6858]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2.5">
                      <PakistanFlagIcon />
                      <span className="font-mono text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#FF6858]">
                        Head Office // Pakistan
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-wider text-white/75">
                      <span className="relative flex h-2 w-2 items-center justify-center">
                        <span className="absolute h-full w-full animate-ping rounded-full bg-[#FF6858] opacity-75" />
                        <span className="relative h-1.5 w-1.5 rounded-full bg-[#FF6858]" />
                      </span>
                      LAHORE · PKT (UTC+5)
                    </span>
                  </div>

                  <p className="mt-2 text-[15.5px] leading-relaxed text-white/95">
                    Hotel MayFair 4th floor, 50-52, E - III, Commercial Zone,
                    Gulberg III, 54660, Lahore, Punjab.
                  </p>
                </div>
              </div>

              <p className="mt-5 text-[16px] leading-[1.7] text-[#8d9cb3]">
                BlackZero Technologies is an enterprise technology partner
                helping businesses modernize operations, integrate AI, and build
                unified software platforms that drive lasting business impact.
              </p>
            </div>

            {/* Right: Find Us Elsewhere Social Buttons */}
            <div className="lg:col-span-5 lg:pl-12">
              <p className="font-mono text-[13px] font-medium uppercase tracking-[0.22em] text-white">
                FIND US ELSEWHERE
              </p>

              <div className="mt-4 flex items-center gap-3">
                {/* Facebook */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="group/soc flex h-11 w-11 items-center justify-center rounded-[4px] border border-white/15 bg-transparent text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF6858] hover:bg-[#FF6858]"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="group/soc flex h-11 w-11 items-center justify-center rounded-[4px] border border-white/15 bg-transparent text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF6858] hover:bg-[#FF6858]"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="group/soc flex h-11 w-11 items-center justify-center rounded-[4px] border border-white/15 bg-transparent text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF6858] hover:bg-[#FF6858]"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>

                {/* YouTube */}
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="group/soc flex h-11 w-11 items-center justify-center rounded-[4px] border border-white/15 bg-transparent text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF6858] hover:bg-[#FF6858]"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM LEGAL & UTILITY BAR */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/15 pt-7 text-[14px] text-[#9eb0c9] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span>© 2026 BlackZero Technologies | All rights reserved.</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {LEGAL_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group/legal inline-flex items-center gap-1 text-[#c4cdd9] transition-colors hover:text-white"
              >
                <span>{item.label}</span>
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  className="text-[#FF6858] opacity-0 transition-all duration-200 group-hover/legal:translate-x-0.5 group-hover/legal:opacity-100"
                >
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
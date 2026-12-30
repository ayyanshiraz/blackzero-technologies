"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const QUICK_LINKS = [
  { label: "About", href: "/about" },
  { label: "Blogs", href: "/blogs" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

const SERVICE_LINKS = [
  { label: "AI and Software Hub", href: "/services/ai-software-hub" },
  { label: "Data Analytics", href: "/services/data-analytics" },
  { label: "Advanced Website and Portal Systems", href: "/services/web-portals" },
  { label: "Hybrid SEO Services (Traditional + AI)", href: "/services/hybrid-seo" },
  { label: "Marketing", href: "/services/marketing" },
  { label: "Creative Design Studio", href: "/services/creative-design-studio" },
];

const PRODUCT_LINKS = [
  { label: "Enterprise Resource Planning (ERP)", href: "/products/erp" },
  { label: "Customer Relationship Management (CRM)", href: "/products/crm" },
  { label: "AI Auditor", href: "/products/AI-auditor" },
  { label: "AI Content Detector", href: "/products/ai-content-detector" },
  { label: "Application Tracking System", href: "/products/application-tracking-system" },
  { label: "Company Invoicer", href: "/products/company-invoicer" },
  { label: "SEO Auditor", href: "/products/seo-auditor" },
  { label: "Lead Generation Software", href: "/products/lead-generation-software" },
  { label: "Laplace Mathematics Equation Solver", href: "/products/laplace-mathematics-equation-solver" },
  { label: "Future Stocks Prediction", href: "/products/future-stocks-prediction" },
  { label: "Email Finder", href: "/products/email-finder" },
  { label: "Phone Number Finder", href: "/products/phone-number-finder" },
];

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61560559093444",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/black-zero-technologies-official/home/?viewAsMember=true",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/blackzerofficial/",
    icon: (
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
    ),
  },
];

function ChevronIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      className="shrink-0 text-[#E7A16D] transition-transform duration-300 group-hover/item:translate-x-1 group-active/item:translate-x-1"
    >
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

export default function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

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
      { threshold: 0.03 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="footer-font relative overflow-hidden border-t border-[#E7A16D]/25 bg-[#1A100A] text-[#F5F2ED]"
    >
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Merriweather:wght@700&family=Source+Sans+3:wght@400;500;600;700&display=swap");

        .footer-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .footer-heading {
          font-family: "Merriweather", Georgia, serif;
        }

        @keyframes footerHorizonBeam {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(350%);
          }
        }

        @keyframes footerPulseLine {
          0%, 100% {
            transform: scaleX(1);
            opacity: 0.85;
          }
          50% {
            transform: scaleX(1.35);
            opacity: 1;
          }
        }

        .animate-horizon-beam {
          animation: footerHorizonBeam 6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        .animate-pulse-line {
          transform-origin: left center;
          animation: footerPulseLine 3.6s ease-in-out infinite;
        }
      `}</style>

      {/* ANIMATED TOP HORIZON BEAM */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] overflow-hidden bg-[#2A1A10]"
      >
        <div className="animate-horizon-beam h-full w-1/3 bg-gradient-to-r from-transparent via-[#E7A16D] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:px-12 lg:py-16">
        {/* 5-COLUMN MAIN FOOTER GRID */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-[1.4fr_0.75fr_1.15fr_1.3fr_1.1fr] lg:gap-10">
          {/* COLUMN 1: DESCRIPTION & SOCIAL MEDIA */}
          <div
            style={{ transitionDelay: "0ms" }}
            className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <Link
              href="/"
              className="group/brand inline-flex items-center gap-2.5"
              aria-label="BlackZero Technologies Home"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#E7A16D]/25 bg-white transition-transform duration-500 group-hover/brand:rotate-12 group-hover/brand:scale-105 group-active/brand:rotate-12 group-active/brand:scale-105">
                <Image
                  src="/logo.webp"
                  alt=""
                  width={44}
                  height={44}
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="whitespace-nowrap text-[12.5px] font-bold tracking-[0.12em] text-[#FFFFFF] transition-colors duration-300 group-hover/brand:text-[#E7A16D] group-active/brand:text-[#E7A16D] sm:text-[14.5px]">
                BLACKZERO TECHNOLOGIES
              </span>
            </Link>

            <p className="mt-4 max-w-[340px] text-[15px] leading-[1.7] text-[#F5F2ED]/80">
              BlackZero Technologies is an enterprise technology partner helping
              businesses modernize operations, integrate AI, and build unified
              software platforms that drive lasting business impact.
            </p>

            <div className="mt-6">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#E7A16D]">
                Follow Us
              </p>
              <div className="mt-3 flex items-center gap-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7A16D]/25 bg-[#2A1A10] text-[#F5F2ED] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:border-[#E7A16D] hover:bg-[#A75D20] hover:text-[#FFFFFF] hover:shadow-[0_8px_20px_rgba(231,161,109,0.28)] active:-translate-y-1 active:scale-105 active:border-[#E7A16D] active:bg-[#A75D20] active:text-[#FFFFFF]"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* COLUMN 2: QUICK LINKS */}
          <div
            style={{ transitionDelay: "110ms" }}
            className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <h3 className="footer-heading text-[16px] font-bold text-[#FFFFFF]">
              Quick Links
            </h3>
            <div className="animate-pulse-line mt-2 h-[2px] w-10 bg-[#E7A16D]" />

            <ul className="mt-5 space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group/item inline-flex items-center gap-2 text-[14px] text-[#FFFFFF] transition-all duration-200 hover:translate-x-1 hover:text-[#E7A16D] active:translate-x-1 active:text-[#E7A16D]"
                  >
                    <ChevronIcon />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: SERVICES */}
          <div
            style={{ transitionDelay: "165ms" }}
            className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <h3 className="footer-heading text-[16px] font-bold text-[#FFFFFF]">
              Services
            </h3>
            <div className="animate-pulse-line mt-2 h-[2px] w-10 bg-[#E7A16D]" />

            <ul className="mt-5 space-y-2.5">
              {SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group/item inline-flex items-start gap-2 text-[14px] text-[#FFFFFF] transition-all duration-200 hover:translate-x-1 hover:text-[#E7A16D] active:translate-x-1 active:text-[#E7A16D]"
                  >
                    <span className="mt-0.5">
                      <ChevronIcon />
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: PRODUCTS */}
          <div
            style={{ transitionDelay: "220ms" }}
            className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <h3 className="footer-heading text-[16px] font-bold text-[#FFFFFF]">
              Products
            </h3>
            <div className="animate-pulse-line mt-2 h-[2px] w-10 bg-[#E7A16D]" />

            <ul className="mt-5 space-y-2.5">
              {PRODUCT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group/item inline-flex items-start gap-2 text-[14px] text-[#FFFFFF] transition-all duration-200 hover:translate-x-1 hover:text-[#E7A16D] active:translate-x-1 active:text-[#E7A16D]"
                  >
                    <span className="mt-0.5">
                      <ChevronIcon />
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 5: CONTACT */}
          <div
            style={{ transitionDelay: "330ms" }}
            className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <h3 className="footer-heading text-[16px] font-bold text-[#FFFFFF]">
              Contact
            </h3>
            <div className="animate-pulse-line mt-2 h-[2px] w-10 bg-[#E7A16D]" />

            <ul className="mt-5 space-y-4 text-[14.5px] text-[#FFFFFF]">
              <li>
                <a
                  href="tel:+923244333267"
                  className="group/item inline-flex items-center gap-2 transition-all duration-200 hover:translate-x-1 hover:text-[#E7A16D] active:translate-x-1 active:text-[#E7A16D]"
                >
                  <ChevronIcon />
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="shrink-0 text-[#E7A16D]"
                  >
                    <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                  </svg>
                  <span>+92 324 4333267</span>
                </a>
              </li>

              <li>
                <a
                  href="mailto:info@blackzero.org"
                  className="group/item inline-flex items-center gap-2 transition-all duration-200 hover:translate-x-1 hover:text-[#E7A16D] active:translate-x-1 active:text-[#E7A16D]"
                >
                  <ChevronIcon />
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="shrink-0 text-[#E7A16D]"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M22 7l-10 6L2 7" />
                  </svg>
                  <span>info@blackzero.org</span>
                </a>
              </li>

              <li>
                <div className="group/item inline-flex items-start gap-2 transition-all duration-200 hover:translate-x-1 hover:text-[#E7A16D] active:translate-x-1 active:text-[#E7A16D]">
                  <span className="mt-1">
                    <ChevronIcon />
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-0.5 shrink-0 text-[#E7A16D]"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span className="leading-relaxed">
                    Hotel MayFair 4th floor, 50-52, E - III, Commercial Zone,
                    Gulberg III, 54660, Lahore, Punjab.
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* BOTTOM LEGAL BAR */}
      <div className="relative z-10 border-t border-[#E7A16D]/20">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-4 py-5 text-[13.5px] text-[#F5F2ED]/65 sm:flex-row sm:px-8 lg:px-12">
          <p className="text-center sm:text-left">
            © 2026 BlackZero Technologies. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#E7A16D] active:text-[#E7A16D]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/return-policy"
              className="transition-colors hover:text-[#E7A16D] active:text-[#E7A16D]"
            >
              Return Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-[#E7A16D] active:text-[#E7A16D]"
            >
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Products", href: "/products", hasDropdown: true },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Resources", href: "/resources", hasDropdown: true },
  { label: "Contact", href: "/contact" },
];

const PRODUCT_LINKS = [
  {
    code: "01",
    title: "Enterprise Resource Planning (ERP)",
    href: "/products/erp",
    subtitle: "Accounts, Stock, BOM Production & HR",
  },
  {
    code: "02",
    title: "Customer Relationship Management (CRM)",
    href: "/products/crm",
    subtitle: "Revenue Pipeline & Omnichannel Inbox",
  },
  {
    code: "03",
    title: "AI Auditor",
    href: "/products/AI-auditor",
    subtitle: "Continuous Compliance & Risk Shield",
  },
  {
    code: "04",
    title: "AI Content Detector",
    href: "/products/ai-content-detector",
    subtitle: "AI Text & Content Verification",
  },
  {
    code: "05",
    title: "Application Tracking System",
    href: "/products/application-tracking-system",
    subtitle: "End-to-End Hiring & Candidate Pipelines",
  },
  {
    code: "06",
    title: "Company Invoicer",
    href: "/products/company-invoicer",
    subtitle: "Fast Billing & Payment Tracking",
  },
  {
    code: "07",
    title: "SEO Auditor",
    href: "/products/seo-auditor",
    subtitle: "Technical SEO Diagnostics & Reporting",
  },
  {
    code: "08",
    title: "Lead Generation Software",
    href: "/products/lead-generation-software",
    subtitle: "Targeted B2B Prospect Discovery",
  },
  {
    code: "09",
    title: "Laplace Mathematics Equation Solver",
    href: "/products/laplace-mathematics-equation-solver",
    subtitle: "Symbolic Transforms & Step-by-Step Solutions",
  },
  {
    code: "10",
    title: "Future Stocks Prediction",
    href: "/products/future-stocks-prediction",
    subtitle: "AI-Assisted Market Trend Analytics",
  },
  {
    code: "11",
    title: "Email Finder",
    href: "/products/email-finder",
    subtitle: "Verified Business Email Discovery",
  },
  {
    code: "12",
    title: "Phone Number Finder",
    href: "/products/phone-number-finder",
    subtitle: "Direct B2B Contact Number Lookup",
  },
];

const SERVICE_LINKS = [
  {
    code: "01",
    title: "AI and Software Hub",
    href: "/services/ai-software-hub",
  },
  {
    code: "02",
    title: "Data Analytics",
    href: "/services/data-analytics",
  },
  {
    code: "03",
    title: "Advanced Website and Portal Systems",
    href: "/services/web-portals",
  },
  {
    code: "04",
    title: "Hybrid SEO Services (Traditional + AI)",
    href: "/services/hybrid-seo",
  },
  {
    code: "05",
    title: "Marketing",
    href: "/services/marketing",
  },
  {
    code: "06",
    title: "Creative Design Studio",
    href: "/services/creative-design-studio",
  },
];

const MOBILE_RESOURCE_LINKS = [
  { label: "About", href: "/about" },
  { label: "Blogs", href: "/blogs" },
  { label: "FAQs", href: "/faqs" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Return Policy", href: "/return-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
];

const SEARCH_ITEMS = [
  ...PRODUCT_LINKS.map((p) => ({
    title: p.title,
    subtitle: p.subtitle,
    href: p.href,
    category: "Product",
  })),
  ...SERVICE_LINKS.map((s) => ({
    title: s.title,
    subtitle: "Service",
    href: s.href,
    category: "Service",
  })),
  ...MOBILE_RESOURCE_LINKS.map((r) => ({
    title: r.label,
    subtitle: "Resource",
    href: r.href,
    category: "Page",
  })),
  { title: "Contact", subtitle: "Get in touch", href: "/contact", category: "Page" },
  { title: "Schedule a Demo", subtitle: "Book a live walkthrough", href: "/schedule-a-demo", category: "Page" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const pillRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const stretchTimerRef = useRef<number | null>(null);
  const closeDropdownTimerRef = useRef<number | null>(null);
  const lastLensLeftRef = useRef(0);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const [appsOpen, setAppsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Pointer coordinates inside the floating pill for live rim refraction
  const [rimPointer, setRimPointer] = useState({
    x: 0,
    y: 0,
    active: false,
  });

  // Optical caliper and magnetic lens state for center navigation items
  const [lens, setLens] = useState({
    left: 0,
    width: 0,
    center: 0,
    visible: false,
    stretch: 1,
  });

  // Magnetic pull offset for the primary CTA button
  const [ctaOffset, setCtaOffset] = useState({ x: 0, y: 0 });

  const filteredSearchItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return SEARCH_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  function cancelCloseDropdown() {
    if (closeDropdownTimerRef.current !== null) {
      window.clearTimeout(closeDropdownTimerRef.current);
      closeDropdownTimerRef.current = null;
    }
  }

  function scheduleCloseDropdown() {
    cancelCloseDropdown();
    closeDropdownTimerRef.current = window.setTimeout(() => {
      setAppsOpen(false);
      setServicesOpen(false);
      setResourcesOpen(false);
    }, 120);
  }

  // Track scroll depth and trigger subtle navbar compression
  useEffect(() => {
    function handleScroll() {
      const y = window.scrollY;
      setScrolled(y > 10);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown and mobile drawer on route navigation
  useEffect(() => {
    setAppsOpen(false);
    setServicesOpen(false);
    setResourcesOpen(false);
    setSearchOpen(false);
    setSearchQuery("");
    setMobileOpen(false);
    setMobileProductsOpen(false);
    setMobileServicesOpen(false);
    setMobileResourcesOpen(false);
  }, [pathname]);

  // Auto-focus search input when opened
  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 30);
    } else {
      setSearchQuery("");
    }
  }, [searchOpen]);

  // Close dropdown when clicking anywhere outside the navbar pill/dropdown
  useEffect(() => {
    function handleDocumentMouseDown(e: MouseEvent) {
      if (!pillRef.current) return;
      if (!pillRef.current.contains(e.target as Node)) {
        cancelCloseDropdown();
        setAppsOpen(false);
        setServicesOpen(false);
        setResourcesOpen(false);
        setSearchOpen(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setAppsOpen(false);
        setServicesOpen(false);
        setResourcesOpen(false);
      }
    }

    document.addEventListener("mousedown", handleDocumentMouseDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleDocumentMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Clear pending timers on unmount
  useEffect(() => {
    return () => {
      if (stretchTimerRef.current !== null) {
        window.clearTimeout(stretchTimerRef.current);
      }
      cancelCloseDropdown();
    };
  }, []);

  function handlePillMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!pillRef.current) return;
    const rect = pillRef.current.getBoundingClientRect();
    setRimPointer({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  }

  function handleNavItemEnter(label: string) {
    const el = itemRefs.current[label];
    const navEl = navRef.current;
    if (!el || !navEl) return;

    const itemRect = el.getBoundingClientRect();
    const navRect = navEl.getBoundingClientRect();
    const nextLeft = itemRect.left - navRect.left;
    const travelDistance = Math.abs(nextLeft - lastLensLeftRef.current);
    const dynamicStretch = Math.min(1 + travelDistance / 520, 1.24);

    lastLensLeftRef.current = nextLeft;

    if (stretchTimerRef.current !== null) {
      window.clearTimeout(stretchTimerRef.current);
    }

    setLens({
      left: nextLeft,
      width: itemRect.width,
      center: nextLeft + itemRect.width / 2,
      visible: true,
      stretch: dynamicStretch,
    });

    // Settle elastic stretch back to 1 after travel impulse
    stretchTimerRef.current = window.setTimeout(() => {
      setLens((prev) => ({ ...prev, stretch: 1 }));
    }, 150);
  }

  function handleNavMouseLeave() {
    if (stretchTimerRef.current !== null) {
      window.clearTimeout(stretchTimerRef.current);
    }
    setLens((prev) => ({ ...prev, visible: false, stretch: 1 }));
  }

  function handleCtaMouseMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setCtaOffset({ x: relX * 8, y: relY * 5 });
  }

  function handleSearchKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && filteredSearchItems.length > 0) {
      e.preventDefault();
      router.push(filteredSearchItems[0].href);
      setSearchOpen(false);
      setSearchQuery("");
    }
  }

  return (
    <header className="pointer-events-none fixed top-3.5 left-0 right-0 z-50 px-3 sm:top-4 sm:px-8 lg:px-12">
      <style>{`
        @keyframes navEntrance {
          0% {
            opacity: 0;
            transform: translateY(-18px) scaleX(0.96);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scaleX(1);
          }
        }

        @keyframes prismUnfold {
          0% {
            opacity: 0;
            transform: perspective(900px) rotateX(-16deg) translateY(-8px) scale(0.97);
          }
          100% {
            opacity: 1;
            transform: perspective(900px) rotateX(0deg) translateY(0px) scale(1);
          }
        }

        @keyframes ribbonSweep {
          0% {
            transform: translateX(-140%) skewX(-24deg);
          }
          100% {
            transform: translateX(260%) skewX(-24deg);
          }
        }

        @keyframes logoHorizontalSpin {
          0% {
            transform: perspective(400px) rotateY(360deg);
          }
          100% {
            transform: perspective(400px) rotateY(0deg);
          }
        }

        @keyframes logoBrandShimmer {
          0% {
            background-position: 200% center;
          }
          100% {
            background-position: -200% center;
          }
        }

        .nav-entrance {
          animation: navEntrance 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .prism-dropdown {
          transform-origin: top center;
          animation: prismUnfold 0.34s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .logo-spin-horizontal {
          transform-style: preserve-3d;
          animation: logoHorizontalSpin 7s linear infinite;
        }

        .group:hover .logo-spin-horizontal,
        .group:active .logo-spin-horizontal {
          animation-duration: 2.4s;
        }

        .brand-wordmark-shimmer {
          background: linear-gradient(
            110deg,
            #FFFFFF 25%,
            #E7A16D 45%,
            #F5F2ED 52%,
            #FFFFFF 70%
          );
          background-size: 220% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: logoBrandShimmer 6s linear infinite;
        }

        .group:hover .brand-wordmark-shimmer,
        .group:active .brand-wordmark-shimmer {
          animation-duration: 2.2s;
        }

        .cta-sheen::after {
          content: "";
          position: absolute;
          inset: 0;
          width: 45%;
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255, 255, 255, 0.25) 50%,
            transparent 100%
          );
          transform: translateX(-140%) skewX(-24deg);
        }

        .cta-sheen:hover::after,
        .cta-sheen:active::after {
          animation: ribbonSweep 0.75s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .search-results-scroll {
          scrollbar-width: thin;
          scrollbar-color: rgba(231, 161, 109, 0.45) transparent;
        }

        .search-results-scroll::-webkit-scrollbar {
          width: 6px;
        }

        .search-results-scroll::-webkit-scrollbar-track {
          background: transparent;
          margin: 6px 0;
        }

        .search-results-scroll::-webkit-scrollbar-thumb {
          background: rgba(231, 161, 109, 0.4);
          border-radius: 9999px;
        }

        .search-results-scroll::-webkit-scrollbar-thumb:hover {
          background: #E7A16D;
        }

        .search-results-scroll::-webkit-scrollbar-button {
          display: none;
          width: 0;
          height: 0;
        }

        .search-clear-white::-webkit-search-cancel-button {
          -webkit-appearance: none;
          appearance: none;
          height: 14px;
          width: 14px;
          cursor: pointer;
          background-color: transparent;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23FFFFFF' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M18 6L6 18M6 6l12 12'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: center;
          background-size: 14px 14px;
          opacity: 0.85;
        }

        .search-clear-white::-webkit-search-cancel-button:hover {
          opacity: 1;
        }
      `}</style>

      {/* FLOATING FULL-PILL NAVBAR WITH INCREASED WIDTH */}
      <div
        ref={pillRef}
        onMouseMove={handlePillMouseMove}
        onMouseLeave={() => {
          setRimPointer((prev) => ({ ...prev, active: false }));
          scheduleCloseDropdown();
        }}
        className={`nav-entrance pointer-events-auto relative mx-auto flex w-full max-w-[1320px] items-center justify-between rounded-full border border-[#E7A16D]/25 bg-[#1A100A] px-4 transition-all duration-300 ease-out sm:px-8 lg:px-10 ${
          scrolled
            ? "h-[60px] shadow-[0_16px_40px_rgba(0,0,0,0.45)] sm:h-[64px]"
            : "h-[64px] shadow-[0_12px_32px_rgba(0,0,0,0.35)] sm:h-[68px]"
        }`}
      >
        {/* CLIPPED INTERIOR FX LAYER (KEEPS DROPDOWN UNCLIPPED) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
        >
          {/* Cursor-following anodized rim illumination */}
          <div
            className="absolute inset-0 rounded-full transition-opacity duration-300"
            style={{
              opacity: rimPointer.active ? 1 : 0,
              background: `radial-gradient(240px circle at ${rimPointer.x}px ${rimPointer.y}px, rgba(231, 161, 109, 0.18), rgba(167, 93, 32, 0.1) 45%, transparent 75%)`,
            }}
          />

          {/* Precision inner glass rim */}
          <div className="absolute inset-[1px] rounded-full border border-[#E7A16D]/15" />

          {/* Subtle top specular hairline */}
          <div
            className="absolute top-0 h-[1.5px] w-44 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#E7A16D]/90 to-transparent transition-opacity duration-300"
            style={{
              left: `${rimPointer.x}px`,
              opacity: rimPointer.active ? 1 : 0,
            }}
          />
        </div>

        {/* LEFT: LOGO + BLACKZERO TECHNOLOGIES WORDMARK */}
        <Link
          href="/"
          className="group relative z-10 flex shrink-0 items-center gap-1.5 py-1 sm:gap-2"
          aria-label="BlackZero Technologies Home"
        >
          {/* Logo Image Housing */}
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full sm:h-11 sm:w-11">
            <Image
              src="/logo.webp"
              alt=""
              width={64}
              height={64}
              className="h-full w-full object-contain"
              priority
            />
          </div>

          {/* Uniform Single-Line Wordmark */}
          <span className="brand-wordmark-shimmer whitespace-nowrap text-[11.5px] font-bold tracking-[0.1em] text-[#FFFFFF] transition-all duration-300 group-hover:tracking-[0.15em] group-active:tracking-[0.12em] sm:text-[14.5px] sm:tracking-[0.12em]">
            BLACKZERO TECHNOLOGIES
          </span>
        </Link>

        {/* CENTER: PRIMARY NAVIGATION WITH FIXED MAGNETIC LENS & DUAL CALIPER */}
        <nav
          ref={navRef}
          onMouseLeave={handleNavMouseLeave}
          className="relative z-10 hidden h-full items-center gap-1 md:flex lg:gap-1.5"
          aria-label="Main navigation"
        >
          {/* Elastic velocity-stretched optical pill centered cleanly behind hovered link */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-0 h-9 rounded-full border border-[#E7A16D]/25 bg-[#2A1A10] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              width: `${lens.width}px`,
              opacity: lens.visible ? 1 : 0,
              transform: `translate3d(${lens.left}px, -50%, 0) scaleX(${lens.stretch})`,
            }}
          />

          {/* Synchronized top optical caliper needle flush with navbar top */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-[3px] w-6 rounded-full bg-[#E7A16D] shadow-[0_0_12px_#E7A16D] transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              opacity: lens.visible ? 1 : 0,
              transform: `translate3d(${lens.center - 12}px, 0, 0)`,
            }}
          />

          {/* Synchronized bottom optical caliper needle flush with navbar bottom */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-[3px] w-6 rounded-full bg-[#A75D20] shadow-[0_0_10px_rgba(167,93,32,0.45)] transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              opacity: lens.visible ? 1 : 0,
              transform: `translate3d(${lens.center - 12}px, 0, 0)`,
            }}
          />

          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;

            if (item.hasDropdown && item.label === "Products") {
              return (
                <div
                  key={item.label}
                  className="relative flex h-full items-center"
                  onMouseEnter={() => {
                    cancelCloseDropdown();
                    setServicesOpen(false);
                    setResourcesOpen(false);
                    setAppsOpen(true);
                    handleNavItemEnter(item.label);
                  }}
                >
                  <div
                    ref={(el) => {
                      itemRefs.current[item.label] = el;
                    }}
                    className="group relative flex items-center gap-1 rounded-full px-3.5 py-2 text-[14px] font-medium text-[#F5F2ED]/85 transition-colors hover:text-[#FFFFFF] active:text-[#FFFFFF]"
                  >
                    <Link
                      href={item.href}
                      onClick={() => {
                        cancelCloseDropdown();
                        setAppsOpen(false);
                        setServicesOpen(false);
                        setResourcesOpen(false);
                      }}
                      className="relative block h-[20px] overflow-hidden leading-[20px]"
                    >
                      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-active:-translate-y-full">
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-full block text-[#E7A16D] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-active:-translate-y-full"
                      >
                        {item.label}
                      </span>
                    </Link>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        cancelCloseDropdown();
                        setServicesOpen(false);
                        setResourcesOpen(false);
                        setAppsOpen((prev) => !prev);
                      }}
                      aria-expanded={appsOpen}
                      aria-label="Toggle Products menu"
                      className="inline-flex cursor-pointer items-center justify-center"
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        className={`transition-transform duration-300 ${
                          appsOpen ? "rotate-180 text-[#E7A16D]" : "text-[#F5F2ED]/70"
                        }`}
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>
                  </div>

                  {/* DROPDOWN WITH WARM PEACH HOVER BAR */}
                  {appsOpen && (
                    <div
                      onMouseEnter={cancelCloseDropdown}
                      onMouseLeave={scheduleCloseDropdown}
                      className="prism-dropdown absolute left-0 top-full z-40 mt-2 w-[260px] rounded-[28px] border border-[#E7A16D]/25 bg-[#1A100A] px-7 py-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
                    >
                      <ul className="space-y-4">
                        {PRODUCT_LINKS.map((product) => (
                          <li key={product.href}>
                            <Link
                              href={product.href}
                              onClick={() => setAppsOpen(false)}
                              className="group/item flex items-center text-[14.5px] font-semibold leading-snug text-[#F5F2ED]/85 transition-colors hover:text-[#E7A16D] active:text-[#E7A16D]"
                            >
                              <span className="mr-0 inline-block h-[1.5px] w-0 shrink-0 bg-[#E7A16D] transition-all duration-200 group-hover/item:mr-2.5 group-hover/item:w-3 group-active/item:mr-2.5 group-active/item:w-3" />
                              <span>{product.title}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            }

            if (item.hasDropdown && item.label === "Services") {
              return (
                <div
                  key={item.label}
                  className="relative flex h-full items-center"
                  onMouseEnter={() => {
                    cancelCloseDropdown();
                    setAppsOpen(false);
                    setResourcesOpen(false);
                    setServicesOpen(true);
                    handleNavItemEnter(item.label);
                  }}
                >
                  <div
                    ref={(el) => {
                      itemRefs.current[item.label] = el;
                    }}
                    className="group relative flex items-center gap-1 rounded-full px-3.5 py-2 text-[14px] font-medium text-[#F5F2ED]/85 transition-colors hover:text-[#FFFFFF] active:text-[#FFFFFF]"
                  >
                    <Link
                      href={item.href}
                      onClick={() => {
                        cancelCloseDropdown();
                        setAppsOpen(false);
                        setServicesOpen(false);
                        setResourcesOpen(false);
                      }}
                      className="relative block h-[20px] overflow-hidden leading-[20px]"
                    >
                      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-active:-translate-y-full">
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-full block text-[#E7A16D] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-active:-translate-y-full"
                      >
                        {item.label}
                      </span>
                    </Link>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        cancelCloseDropdown();
                        setAppsOpen(false);
                        setResourcesOpen(false);
                        setServicesOpen((prev) => !prev);
                      }}
                      aria-expanded={servicesOpen}
                      aria-label="Toggle Services menu"
                      className="inline-flex cursor-pointer items-center justify-center"
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        className={`transition-transform duration-300 ${
                          servicesOpen ? "rotate-180 text-[#E7A16D]" : "text-[#F5F2ED]/70"
                        }`}
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>
                  </div>

                  {/* DROPDOWN WITH WARM PEACH HOVER BAR */}
                  {servicesOpen && (
                    <div
                      onMouseEnter={cancelCloseDropdown}
                      onMouseLeave={scheduleCloseDropdown}
                      className="prism-dropdown absolute left-0 top-full z-40 mt-2 w-[260px] rounded-[28px] border border-[#E7A16D]/25 bg-[#1A100A] px-7 py-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
                    >
                      <ul className="space-y-4">
                        {SERVICE_LINKS.map((service) => (
                          <li key={service.href}>
                            <Link
                              href={service.href}
                              onClick={() => setServicesOpen(false)}
                              className="group/item flex items-center text-[14.5px] font-semibold leading-snug text-[#F5F2ED]/85 transition-colors hover:text-[#E7A16D] active:text-[#E7A16D]"
                            >
                              <span className="mr-0 inline-block h-[1.5px] w-0 shrink-0 bg-[#E7A16D] transition-all duration-200 group-hover/item:mr-2.5 group-hover/item:w-3 group-active/item:mr-2.5 group-active/item:w-3" />
                              <span>{service.title}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            }

            if (item.hasDropdown && item.label === "Resources") {
              return (
                <div
                  key={item.label}
                  className="relative flex h-full items-center"
                  onMouseEnter={() => {
                    cancelCloseDropdown();
                    setAppsOpen(false);
                    setServicesOpen(false);
                    setResourcesOpen(true);
                    handleNavItemEnter(item.label);
                  }}
                >
                  <button
                    ref={(el) => {
                      itemRefs.current[item.label] = el;
                    }}
                    type="button"
                    onClick={() => {
                      cancelCloseDropdown();
                      setAppsOpen(false);
                      setServicesOpen(false);
                      setResourcesOpen((prev) => !prev);
                    }}
                    aria-expanded={resourcesOpen}
                    className={`group relative flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors ${
                      isActive || resourcesOpen
                        ? "text-[#E7A16D]"
                        : "text-[#F5F2ED]/85 hover:text-[#FFFFFF] active:text-[#FFFFFF]"
                    }`}
                  >
                    {/* Split-shutter kinetic slot-reel text */}
                    <span className="relative block h-[20px] overflow-hidden leading-[20px]">
                      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-active:-translate-y-full">
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-full block text-[#E7A16D] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-active:-translate-y-full"
                      >
                        {item.label}
                      </span>
                    </span>
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      className={`transition-transform duration-300 ${
                        resourcesOpen ? "rotate-180 text-[#E7A16D]" : "text-[#F5F2ED]/70"
                      }`}
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>

                  {/* DROPDOWN WITH WARM PEACH HOVER BAR */}
                  {resourcesOpen && (
                    <div
                      onMouseEnter={cancelCloseDropdown}
                      onMouseLeave={scheduleCloseDropdown}
                      className="prism-dropdown absolute left-0 top-full z-40 mt-2 w-[260px] rounded-[28px] border border-[#E7A16D]/25 bg-[#1A100A] px-7 py-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
                    >
                      <ul className="space-y-4">
                        {MOBILE_RESOURCE_LINKS.map((subItem) => (
                          <li key={subItem.href}>
                            <Link
                              href={subItem.href}
                              onClick={() => setResourcesOpen(false)}
                              className="group/item flex items-center text-[14.5px] font-semibold leading-snug text-[#F5F2ED]/85 transition-colors hover:text-[#E7A16D] active:text-[#E7A16D]"
                            >
                              <span className="mr-0 inline-block h-[1.5px] w-0 shrink-0 bg-[#E7A16D] transition-all duration-200 group-hover/item:mr-2.5 group-hover/item:w-3 group-active/item:mr-2.5 group-active/item:w-3" />
                              <span>{subItem.label}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                ref={(el) => {
                  itemRefs.current[item.label] = el;
                }}
                href={item.href}
                onMouseEnter={() => {
                  scheduleCloseDropdown();
                  handleNavItemEnter(item.label);
                }}
                className={`group relative rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors ${
                  isActive
                    ? "text-[#E7A16D]"
                    : "text-[#F5F2ED]/85 hover:text-[#FFFFFF] active:text-[#FFFFFF]"
                }`}
              >
                {/* Split-shutter kinetic slot-reel text */}
                <span className="relative block h-[20px] overflow-hidden leading-[20px]">
                  <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-active:-translate-y-full">
                    {item.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-full block text-[#E7A16D] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-active:-translate-y-full"
                  >
                    {item.label}
                  </span>
                </span>
              </Link>
            );
          })}
        </nav>

        {/* RIGHT: CALL, LANGUAGE, ACCOUNT, SEARCH ICONS + SCHEDULE A DEMO CTA */}
        <div className="relative z-10 hidden items-center gap-2.5 md:flex">
          {/* Call icon */}
          <Link
            href="/contact"
            aria-label="Call us"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#F5F2ED]/85 transition-colors hover:bg-[#2A1A10] hover:text-[#E7A16D] active:bg-[#2A1A10] active:text-[#E7A16D]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
            </svg>
          </Link>

          {/* Language / Globe icon */}
          <button
            type="button"
            aria-label="Language selector"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#F5F2ED]/85 transition-colors hover:bg-[#2A1A10] hover:text-[#E7A16D] active:bg-[#2A1A10] active:text-[#E7A16D]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9.5" />
              <ellipse cx="12" cy="12" rx="4.2" ry="9.5" />
              <path d="M2.8 9.2h18.4M2.8 14.8h18.4" />
            </svg>
          </button>

          {/* Account icon */}
          <Link
            href="/sign-in"
            aria-label="Account sign in"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#F5F2ED]/85 transition-colors hover:bg-[#2A1A10] hover:text-[#E7A16D] active:bg-[#2A1A10] active:text-[#E7A16D]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <circle cx="12" cy="7.5" r="4" />
              <path d="M4.5 20.5c0-3.8 3.36-6.5 7.5-6.5s7.5 2.7 7.5 6.5v.5h-15v-.5z" />
            </svg>
          </Link>

          {/* Search icon */}
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search"
            aria-expanded={searchOpen}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#F5F2ED]/85 transition-colors hover:bg-[#2A1A10] hover:text-[#E7A16D] active:bg-[#2A1A10] active:text-[#E7A16D]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.6-3.6" />
            </svg>
          </button>

          <Link
            href="/schedule-a-demo"
            onMouseMove={handleCtaMouseMove}
            onMouseLeave={() => setCtaOffset({ x: 0, y: 0 })}
            style={{
              transform: `translate3d(${ctaOffset.x}px, ${ctaOffset.y}px, 0)`,
            }}
            className="cta-sheen relative inline-flex items-center justify-center overflow-hidden rounded-full bg-[#A75D20] px-5 py-2 text-[14px] font-semibold text-white shadow-[0_6px_18px_rgba(167,93,32,0.3)] transition-transform duration-200 ease-out active:bg-[#E7A16D]"
          >
            <span className="relative z-10">Schedule a demo</span>
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="relative z-10 inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#FFFFFF] transition-colors hover:bg-[#2A1A10] active:bg-[#2A1A10] active:text-[#FFFFFF] md:hidden"
        >
          {mobileOpen ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>

        {/* FUNCTIONAL SEARCH BAR TOGGLE */}
        {searchOpen && (
          <div className="prism-dropdown absolute right-0 top-full z-40 mt-3 w-full max-w-sm rounded-2xl border border-[#E7A16D]/25 bg-[#1A100A] p-3 text-[#FFFFFF] shadow-[0_20px_48px_rgba(0,0,0,0.45)]">
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search products, services, resources..."
              className="search-clear-white w-full rounded-xl border border-[#E7A16D]/25 bg-[#2A1A10] px-3.5 py-2 text-sm text-[#FFFFFF] placeholder-[#F5F2ED]/50 outline-none focus:border-[#E7A16D]"
            />

            {searchQuery.trim() !== "" && (
              <div className="search-results-scroll mt-2 max-h-64 overflow-y-auto pr-1">
                {filteredSearchItems.length > 0 ? (
                  <ul className="space-y-1">
                    {filteredSearchItems.map((result) => (
                      <li key={result.href}>
                        <Link
                          href={result.href}
                          onClick={() => {
                            setSearchOpen(false);
                            setSearchQuery("");
                          }}
                          className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#2A1A10] active:bg-[#2A1A10]"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-[#FFFFFF]">
                              {result.title}
                            </p>
                            <p className="truncate text-xs text-[#F5F2ED]/60">
                              {result.subtitle}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full border border-[#E7A16D]/25 bg-[#2A1A10] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#E7A16D]">
                            {result.category}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-3 py-3 text-center text-xs text-[#F5F2ED]/60">
                    No matching results for &ldquo;{searchQuery}&rdquo;
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* MOBILE FLOATING ROUNDED DRAWER */}
      {mobileOpen && (
        <div className="prism-dropdown pointer-events-auto mx-auto mt-3 max-h-[calc(100vh-6rem)] max-w-[1320px] overflow-y-auto rounded-3xl border border-[#E7A16D]/25 bg-[#1A100A] px-5 py-5 text-[#FFFFFF] shadow-[0_20px_48px_rgba(0,0,0,0.45)] md:hidden">
          <div className="flex flex-col gap-1">
            {/* Products Collapsible Dropdown */}
            <div className="pb-1">
              <div className="flex w-full items-center justify-between rounded-xl px-2 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#FFFFFF]">
                <Link
                  href="/products"
                  onClick={() => setMobileProductsOpen(true)}
                  className="flex-1 rounded-lg py-1.5 transition-colors hover:bg-[#2A1A10] active:bg-[#2A1A10]"
                >
                  Products
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileProductsOpen((prev) => !prev)}
                  aria-expanded={mobileProductsOpen}
                  aria-label="Toggle Products dropdown"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-[#2A1A10] active:bg-[#2A1A10]"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    className={`transition-transform duration-200 ${
                      mobileProductsOpen ? "rotate-180" : ""
                    }`}
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
              </div>
              {mobileProductsOpen && (
                <div className="mt-1 space-y-0.5 pl-1">
                  {PRODUCT_LINKS.map((product) => (
                    <Link
                      key={product.href}
                      href={product.href}
                      className="block rounded-xl px-3 py-2 text-sm font-medium text-[#FFFFFF]/85 transition-colors hover:bg-[#2A1A10] hover:text-[#FFFFFF] active:bg-[#2A1A10] active:text-[#FFFFFF]"
                    >
                      {product.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Services Collapsible Dropdown */}
            <div className="border-t border-[#E7A16D]/20 pt-1 pb-1">
              <div className="flex w-full items-center justify-between rounded-xl px-2 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#FFFFFF]">
                <Link
                  href="/services"
                  onClick={() => setMobileServicesOpen(true)}
                  className="flex-1 rounded-lg py-1.5 transition-colors hover:bg-[#2A1A10] active:bg-[#2A1A10]"
                >
                  Services
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  aria-expanded={mobileServicesOpen}
                  aria-label="Toggle Services dropdown"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-[#2A1A10] active:bg-[#2A1A10]"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    className={`transition-transform duration-200 ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
              </div>
              {mobileServicesOpen && (
                <div className="mt-1 space-y-0.5 pl-1">
                  {SERVICE_LINKS.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      className="block rounded-xl px-3 py-2 text-sm font-medium text-[#FFFFFF]/85 transition-colors hover:bg-[#2A1A10] hover:text-[#FFFFFF] active:bg-[#2A1A10] active:text-[#FFFFFF]"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Resources Collapsible Dropdown + Contact */}
            <div className="border-t border-[#E7A16D]/20 pt-1">
              {NAV_ITEMS.filter(
                (item) => item.label !== "Products" && item.label !== "Services"
              ).map((item) =>
                item.label === "Resources" ? (
                  <div key={item.label} className="py-0.5">
                    <div className="flex w-full items-center justify-between rounded-xl px-2 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#FFFFFF]">
                      <button
                        type="button"
                        onClick={() => setMobileResourcesOpen((prev) => !prev)}
                        aria-expanded={mobileResourcesOpen}
                        className="flex-1 cursor-pointer rounded-lg py-1.5 text-left transition-colors hover:bg-[#2A1A10] active:bg-[#2A1A10]"
                      >
                        {item.label}
                      </button>
                      <button
                        type="button"
                        onClick={() => setMobileResourcesOpen((prev) => !prev)}
                        aria-expanded={mobileResourcesOpen}
                        aria-label="Toggle Resources dropdown"
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-[#2A1A10] active:bg-[#2A1A10]"
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          className={`transition-transform duration-200 ${
                            mobileResourcesOpen ? "rotate-180" : ""
                          }`}
                        >
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </button>
                    </div>
                    {mobileResourcesOpen && (
                      <div className="mt-1 space-y-0.5 pl-1">
                        {MOBILE_RESOURCE_LINKS.map((subItem) => (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            className="block rounded-xl px-3 py-2 text-sm font-medium text-[#FFFFFF]/85 transition-colors hover:bg-[#2A1A10] hover:text-[#FFFFFF] active:bg-[#2A1A10] active:text-[#FFFFFF]"
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block rounded-xl px-3 py-2.5 text-sm font-medium text-[#FFFFFF]/85 transition-colors hover:bg-[#2A1A10] hover:text-[#FFFFFF] active:bg-[#2A1A10] active:text-[#FFFFFF]"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>

            <div className="mt-3 flex items-center gap-3 border-t border-[#E7A16D]/20 pt-4">
              <Link
                href="/sign-in"
                className="flex-1 rounded-full border border-[#E7A16D]/30 py-2.5 text-center text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#2A1A10] active:bg-[#2A1A10] active:text-[#FFFFFF]"
              >
                Account
              </Link>
              <Link
                href="/schedule-a-demo"
                className="flex-1 rounded-full bg-[#A75D20] py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#E7A16D] active:bg-[#E7A16D]"
              >
                Schedule a demo
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
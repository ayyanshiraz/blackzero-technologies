"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Products", href: "/products", hasDropdown: true },
  { label: "Services", href: "/services" },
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
    href: "/products/ai-auditor",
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

const MOBILE_RESOURCE_LINKS = [
  { label: "About", href: "/about" },
  { label: "Blogs", href: "/blogs" },
  { label: "FAQs", href: "/faqs" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Return Policy", href: "/return-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
];

export default function Navbar() {
  const pathname = usePathname();
  const pillRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const stretchTimerRef = useRef<number | null>(null);
  const closeDropdownTimerRef = useRef<number | null>(null);
  const lastLensLeftRef = useRef(0);

  const [appsOpen, setAppsOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);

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
      setResourcesOpen(false);
    }, 120);
  }

  // Track scroll depth and trigger subtle navbar compression
  useEffect(() => {
    function handleScroll() {
      const y = window.scrollY;
      setScrolled(y > 10);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(Math.max(y / maxScroll, 0), 1) : 0;
      setScrollProgress(ratio);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown and mobile drawer on route navigation
  useEffect(() => {
    setAppsOpen(false);
    setResourcesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  // Close dropdown when clicking anywhere outside the navbar pill/dropdown
  useEffect(() => {
    function handleDocumentMouseDown(e: MouseEvent) {
      if (!pillRef.current) return;
      if (!pillRef.current.contains(e.target as Node)) {
        cancelCloseDropdown();
        setAppsOpen(false);
        setResourcesOpen(false);
      }
    }

    document.addEventListener("mousedown", handleDocumentMouseDown);
    return () => document.removeEventListener("mousedown", handleDocumentMouseDown);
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

  return (
    <header className="pointer-events-none fixed top-3.5 left-0 right-0 z-50 px-4 sm:top-4 sm:px-8 lg:px-12">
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

        .group:hover .logo-spin-horizontal {
          animation-duration: 2.4s;
        }

        .brand-wordmark-shimmer {
          background: linear-gradient(
            110deg,
            #ffffff 25%,
            #F4EDE0 45%,
            #FF6B5B 52%,
            #ffffff 70%
          );
          background-size: 220% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: logoBrandShimmer 6s linear infinite;
        }

        .group:hover .brand-wordmark-shimmer {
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

        .cta-sheen:hover::after {
          animation: ribbonSweep 0.75s cubic-bezier(0.22, 1, 0.36, 1);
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
        className={`nav-entrance pointer-events-auto relative mx-auto flex w-full max-w-[1320px] items-center justify-between rounded-full bg-[#001845] px-6 transition-all duration-300 ease-out sm:px-8 lg:px-10 ${
          scrolled
            ? "h-[64px] shadow-[0_16px_40px_rgba(0,24,69,0.34)]"
            : "h-[68px] shadow-[0_12px_32px_rgba(0,24,69,0.24)]"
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
              background: `radial-gradient(240px circle at ${rimPointer.x}px ${rimPointer.y}px, rgba(255, 107, 91, 0.24), rgba(244, 237, 224, 0.08) 45%, transparent 75%)`,
            }}
          />

          {/* Precision inner glass rim */}
          <div className="absolute inset-[1px] rounded-full border border-white/12" />

          {/* Subtle top specular hairline */}
          <div
            className="absolute top-0 h-[1.5px] w-44 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#FF6B5B]/80 to-transparent transition-opacity duration-300"
            style={{
              left: `${rimPointer.x}px`,
              opacity: rimPointer.active ? 1 : 0,
            }}
          />

          {/* Live scroll perimeter telemetry filament */}
          <div className="absolute bottom-0 left-8 right-8 h-[2px] overflow-hidden rounded-full bg-white/5">
            <div
              className="h-full origin-left bg-gradient-to-r from-[#FF6B5B]/60 via-[#FF6B5B] to-[#F4EDE0] transition-transform duration-150 ease-out"
              style={{ transform: `scaleX(${scrollProgress})` }}
            />
          </div>
        </div>

        {/* LEFT: LOGO + BLACKZERO TECHNOLOGIES WORDMARK */}
        <Link
          href="/"
          className="group relative z-10 flex shrink-0 items-center gap-2 py-1"
          aria-label="BlackZero Technologies Home"
        >
          {/* Logo Image Housing */}
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full">
            <Image
              src="/logo.png"
              alt="BlackZero Technologies Logo"
              width={64}
              height={64}
              className="h-full w-full object-contain"
              priority
            />
          </div>

          {/* Uniform White Single-Line Wordmark */}
          <span className="brand-wordmark-shimmer whitespace-nowrap text-[13.5px] font-bold tracking-[0.12em] text-white transition-all duration-300 group-hover:tracking-[0.15em] sm:text-[14.5px]">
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
            className="pointer-events-none absolute top-1/2 left-0 h-9 rounded-full border border-white/15 bg-white/10 transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              width: `${lens.width}px`,
              opacity: lens.visible ? 1 : 0,
              transform: `translate3d(${lens.left}px, -50%, 0) scaleX(${lens.stretch})`,
            }}
          />

          {/* Synchronized top optical caliper needle flush with navbar top */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-[3px] w-6 rounded-full bg-[#FF6B5B] shadow-[0_0_12px_#FF6B5B] transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              opacity: lens.visible ? 1 : 0,
              transform: `translate3d(${lens.center - 12}px, 0, 0)`,
            }}
          />

          {/* Synchronized bottom optical caliper needle flush with navbar bottom */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-[3px] w-6 rounded-full bg-[#F4EDE0] shadow-[0_0_10px_rgba(244,237,224,0.75)] transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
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
                    setResourcesOpen(false);
                    setAppsOpen(true);
                    handleNavItemEnter(item.label);
                  }}
                >
                  <div
                    ref={(el) => {
                      itemRefs.current[item.label] = el;
                    }}
                    className="group relative flex items-center gap-1 rounded-full px-3.5 py-2 text-[14px] font-medium text-white/90 transition-colors hover:text-white"
                  >
                    <Link
                      href={item.href}
                      onClick={() => {
                        cancelCloseDropdown();
                        setAppsOpen(false);
                        setResourcesOpen(false);
                      }}
                      className="relative block h-[20px] overflow-hidden leading-[20px]"
                    >
                      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-full block text-[#FF6B5B] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
                      >
                        {item.label}
                      </span>
                    </Link>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        cancelCloseDropdown();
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
                          appsOpen ? "rotate-180 text-[#FF6B5B]" : "text-white/70"
                        }`}
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>
                  </div>

                  {/* EXACT DROPDOWN MATCHING SCREENSHOT WITH CORAL HOVER BAR */}
                  {appsOpen && (
                    <div
                      onMouseEnter={cancelCloseDropdown}
                      onMouseLeave={scheduleCloseDropdown}
                      className="prism-dropdown absolute left-0 top-full z-40 mt-2 w-[260px] rounded-[28px] border border-white/10 bg-[#001845] px-7 py-6 shadow-[0_24px_60px_rgba(0,24,69,0.45)]"
                    >
                      <ul className="space-y-4">
                        {PRODUCT_LINKS.map((product) => (
                          <li key={product.href}>
                            <Link
                              href={product.href}
                              onClick={() => setAppsOpen(false)}
                              className="group/item flex items-center text-[14.5px] font-semibold leading-snug text-white/80 transition-colors hover:text-white"
                            >
                              <span className="mr-0 inline-block h-[1.5px] w-0 shrink-0 bg-[#FF6B5B] transition-all duration-200 group-hover/item:mr-2.5 group-hover/item:w-3" />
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

            if (item.hasDropdown && item.label === "Resources") {
              return (
                <div
                  key={item.label}
                  className="relative flex h-full items-center"
                  onMouseEnter={() => {
                    cancelCloseDropdown();
                    setAppsOpen(false);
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
                      setResourcesOpen((prev) => !prev);
                    }}
                    aria-expanded={resourcesOpen}
                    className={`group relative flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors ${
                      isActive || resourcesOpen
                        ? "text-[#FF6B5B]"
                        : "text-white/90 hover:text-white"
                    }`}
                  >
                    {/* Split-shutter kinetic slot-reel text */}
                    <span className="relative block h-[20px] overflow-hidden leading-[20px]">
                      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-full block text-[#FF6B5B] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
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
                        resourcesOpen ? "rotate-180 text-[#FF6B5B]" : "text-white/70"
                      }`}
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>

                  {/* EXACT DROPDOWN MATCHING SCREENSHOT WITH CORAL HOVER BAR */}
                  {resourcesOpen && (
                    <div
                      onMouseEnter={cancelCloseDropdown}
                      onMouseLeave={scheduleCloseDropdown}
                      className="prism-dropdown absolute left-0 top-full z-40 mt-2 w-[260px] rounded-[28px] border border-white/10 bg-[#001845] px-7 py-6 shadow-[0_24px_60px_rgba(0,24,69,0.45)]"
                    >
                      <ul className="space-y-4">
                        {MOBILE_RESOURCE_LINKS.map((subItem) => (
                          <li key={subItem.href}>
                            <Link
                              href={subItem.href}
                              onClick={() => setResourcesOpen(false)}
                              className="group/item flex items-center text-[14.5px] font-semibold leading-snug text-white/80 transition-colors hover:text-white"
                            >
                              <span className="mr-0 inline-block h-[1.5px] w-0 shrink-0 bg-[#FF6B5B] transition-all duration-200 group-hover/item:mr-2.5 group-hover/item:w-3" />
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
                  isActive ? "text-[#FF6B5B]" : "text-white/90 hover:text-white"
                }`}
              >
                {/* Split-shutter kinetic slot-reel text */}
                <span className="relative block h-[20px] overflow-hidden leading-[20px]">
                  <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                    {item.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-full block text-[#FF6B5B] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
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
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-[#FF6B5B]"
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
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-[#FF6B5B]"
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
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-[#FF6B5B]"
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
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-[#FF6B5B]"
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
            href="/try-free"
            onMouseMove={handleCtaMouseMove}
            onMouseLeave={() => setCtaOffset({ x: 0, y: 0 })}
            style={{
              transform: `translate3d(${ctaOffset.x}px, ${ctaOffset.y}px, 0)`,
            }}
            className="cta-sheen relative inline-flex items-center justify-center overflow-hidden rounded-full bg-[#FF6B5B] px-5 py-2 text-[14px] font-semibold text-white shadow-[0_6px_18px_rgba(255,107,91,0.35)] transition-transform duration-200 ease-out hover:bg-[#ff5644]"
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
          className="relative z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 md:hidden"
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

        {/* OPTIONAL SEARCH BAR TOGGLE */}
        {searchOpen && (
          <div className="prism-dropdown absolute right-0 top-full z-40 mt-3 w-full max-w-sm rounded-2xl border border-white/15 bg-[#001845] p-3 text-white shadow-[0_20px_48px_rgba(0,24,69,0.4)]">
            <input
              type="search"
              placeholder="Search products, services, resources..."
              className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-sm text-white placeholder-white/55 outline-none focus:border-[#FF6B5B]"
            />
          </div>
        )}
      </div>

      {/* MOBILE FLOATING ROUNDED DRAWER */}
      {mobileOpen && (
        <div className="prism-dropdown pointer-events-auto mx-auto mt-3 max-w-[1320px] rounded-3xl border border-white/15 bg-[#001845] px-5 py-5 text-white shadow-[0_20px_48px_rgba(0,24,69,0.4)] md:hidden">
          <div className="flex flex-col gap-1">
            <div className="pb-2">
              <p className="px-2 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#FF6B5B]">
                Products
              </p>
              {PRODUCT_LINKS.map((product) => (
                <Link
                  key={product.href}
                  href={product.href}
                  className="block rounded-xl px-3 py-2 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {product.title}
                </Link>
              ))}
            </div>

            <div className="border-t border-white/10 pt-2">
              {NAV_ITEMS.filter((item) => item.label !== "Products").map((item) =>
                item.label === "Resources" ? (
                  <div key={item.label} className="py-1">
                    <p className="px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#FF6B5B]">
                      {item.label}
                    </p>
                    {MOBILE_RESOURCE_LINKS.map((subItem) => (
                      <Link
                        key={subItem.href}
                        href={subItem.href}
                        className="block rounded-xl px-3 py-2 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block rounded-xl px-3 py-2 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>

            <div className="mt-3 flex items-center gap-3 border-t border-white/10 pt-4">
              <Link
                href="/sign-in"
                className="flex-1 rounded-full border border-white/25 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Account
              </Link>
              <Link
                href="/try-free"
                className="flex-1 rounded-full bg-[#FF6B5B] py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#ff5644]"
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
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { MarketingServiceItem } from "../app/services/marketing/page";

interface MarketingClientProps {
  services: MarketingServiceItem[];
}

function MarketingRow({
  service,
  index,
}: {
  service: MarketingServiceItem;
  index: number;
}) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  // Even index (01, 03, 05): Image Left, Text Right
  // Odd index (02, 04): Text Left, Image Right
  const isImageLeft = index % 2 === 0;
  const hasSubServices = Boolean(
    service.subServices && service.subServices.length > 0
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      id={service.id}
      ref={sectionRef}
      className="group scroll-mt-28 rounded-[24px] bg-gradient-to-r from-[#E7A16D] to-[#A75D20] p-[3px] shadow-[0_16px_48px_rgba(11,10,8,0.06)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_24px_56px_rgba(167,93,32,0.14)]"
    >
      <section className="relative overflow-hidden rounded-[21px] bg-[#FFFFFF] px-6 py-7 text-[#0B0A08] sm:px-10 sm:py-8 lg:px-12 lg:py-9">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Text Column */}
          <div
            className={`flex flex-col justify-center lg:col-span-5 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isImageLeft ? "lg:order-2" : "lg:order-1"
            } ${inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold tracking-widest text-[#E7A16D]">
                {service.index}
              </span>
            </div>

            <h2 className="mkt-hero-marker mt-2 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0B0A08] sm:text-[36px]">
              {service.title}
            </h2>

            <p className="mt-3 max-w-[520px] text-[15px] leading-[1.6] text-[#0B0A08]/75">
              {service.description}
            </p>

            {/* Capability Pills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {service.capabilities.map((cap) => (
                <span
                  key={cap}
                  className="inline-flex items-center rounded-full bg-[#E7A16D] px-3.5 py-1.5 text-[12.5px] font-semibold text-white shadow-[0_6px_16px_rgba(231,161,109,0.24)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#A75D20]"
                >
                  {cap}
                </span>
              ))}
            </div>

            {/* Link to separate Digital Marketing page */}
            {hasSubServices && (
              <div className="mt-6">
                <Link
                  href="/services/marketing/digital-marketing"
                  className="inline-flex items-center gap-2 rounded-[8px] bg-[#A75D20] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(167,93,32,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E7A16D]"
                >
                  <span>Click to Discover More</span>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </div>
            )}
          </div>

          {/* Image Column */}
          <div
            className={`relative lg:col-span-7 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isImageLeft ? "lg:order-1" : "lg:order-2"
            } ${inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
          >
            <div className="relative overflow-hidden rounded-[18px] border border-[#F0D4BB] bg-[#F5F2ED] shadow-[0_18px_44px_rgba(11,10,8,0.08)]">
              <img
                src={service.imageSrc}
                alt={service.imageAlt}
                className="block aspect-[16/9] max-h-[380px] w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function MarketingClient({ services }: MarketingClientProps) {
  return (
    <main className="mkt-font relative min-h-screen bg-[#F5F2ED] text-[#0B0A08]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700;900&family=Source+Sans+3:wght@200;300;400;600;700&display=swap");

        .mkt-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .mkt-hero-marker {
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
          text-shadow: 3px 3px 0px rgba(167, 93, 32, 0.14);
        }

        .mkt-grid-surface {
          background-color: #F5F2ED;
          background-image:
            radial-gradient(circle at 90% 80%, rgba(231, 161, 109, 0.22) 0%, rgba(240, 212, 187, 0.14) 28%, rgba(245, 242, 237, 0) 58%),
            linear-gradient(to right, rgba(11, 10, 8, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(11, 10, 8, 0.04) 1px, transparent 1px);
          background-size: 100% 100%, 72px 72px, 72px 72px;
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="mkt-grid-surface relative -mt-32 overflow-hidden border-b border-[#F0D4BB] px-6 pt-36 pb-14 sm:pt-40 sm:pb-16 lg:px-12">
        {/* Hero Background Image — put your image in public/services/marketing-hero.webp or change the src path */}
        <img
          src="/services/marketing-hero.webp"
          alt="Marketing hero background"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-100"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F5F2ED]/60 via-[#F5F2ED]/40 to-[#F5F2ED]/75"
        />

        <div className="relative z-10 mx-auto max-w-[960px] text-center">
          <h1 className="mkt-hero-marker text-[44px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B0A08] sm:text-[58px] lg:text-[68px]">
            Marketing <span className="text-[#E7A16D]">Services</span>
          </h1>

          <p className="mx-auto mt-5 max-w-[700px] text-[20px] leading-[1.6] text-[#0B0A08]/80 sm:text-[23px]">
            Execute data-driven paid acquisition, full-funnel digital marketing,
            branding, PR campaigns, and traditional marketing built for scalable
            growth.
          </p>
        </div>
      </section>

      {/* BREADCRUMBS */}
      <nav
        aria-label="Breadcrumb"
        className="mx-auto max-w-[1440px] px-4 pt-8 sm:px-6 lg:px-8"
      >
        <ol className="flex flex-wrap items-center gap-2 text-[14px] font-medium text-[#0B0A08]/70">
          <li>
            <Link href="/" className="transition-colors hover:text-[#A75D20]">
              Home
            </Link>
          </li>
          <li aria-hidden="true" className="text-[#E7A16D]">
            /
          </li>
          <li>
            <Link
              href="/services"
              className="transition-colors hover:text-[#A75D20]"
            >
              Services
            </Link>
          </li>
          <li aria-hidden="true" className="text-[#E7A16D]">
            /
          </li>
          <li className="font-semibold text-[#0B0A08]">Marketing</li>
        </ol>
      </nav>

      {/* 5 ALTERNATING SPLIT SHOWCASE ROWS */}
      <div className="mx-auto max-w-[1440px] space-y-12 px-4 py-10 sm:space-y-16 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        {services.map((service, idx) => (
          <MarketingRow key={service.id} service={service} index={idx} />
        ))}
      </div>
    </main>
  );
}
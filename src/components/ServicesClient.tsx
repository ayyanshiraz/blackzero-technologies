"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { ServiceItem } from "../app/services/page";

interface ServicesClientProps {
  services: ServiceItem[];
}

function ServiceCard({
  service,
  delayMs,
}: {
  service: ServiceItem;
  delayMs: number;
}) {
  const cardRef = useRef<HTMLAnchorElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Link
      href={service.href}
      ref={cardRef}
      style={{ transitionDelay: inView ? "0ms" : `${delayMs}ms` }}
      className={`group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] border border-[#E7A16D]/25 bg-[#2A1A10] p-5 text-[#F5F2ED] shadow-[0_14px_38px_rgba(42,26,16,0.22)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:border-[#E7A16D]/70 hover:shadow-[0_26px_60px_rgba(42,26,16,0.36)] active:-translate-y-2 active:border-[#E7A16D]/70 active:shadow-[0_26px_60px_rgba(42,26,16,0.36)] sm:p-6 ${
        inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      {/* Clean Top Accent Line Reveal on Hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#E7A16D] to-[#A75D20] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-active:scale-x-100"
      />

      <div>
        {/* Image Frame */}
        <div className="relative overflow-hidden rounded-[14px] border border-[#E7A16D]/20 bg-[#1A100A]">
          <img
            src={service.imageSrc}
            alt={service.imageAlt}
            className="block aspect-[16/10] w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-active:scale-[1.04]"
          />
        </div>

        {/* Index */}
        <div className="mt-5 flex items-center">
          <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#E7A16D]">
            {service.index}
          </span>
        </div>

        {/* Title */}
        <h2 className="mt-2 text-[22px] font-bold leading-[1.25] tracking-[-0.015em] text-[#FFFFFF] sm:text-[24px]">
          {service.title}
        </h2>

        {/* Description */}
        <p className="mt-3 text-[14.5px] leading-[1.62] text-[#F5F2ED]/85">
          {service.description}
        </p>

        {/* Capability Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {service.capabilities.map((cap) => (
            <span
              key={cap}
              className="rounded-full bg-[#A75D20] px-2.5 py-1 text-[11.5px] font-semibold text-white shadow-[0_4px_12px_rgba(167,93,32,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E7A16D] active:-translate-y-0.5 active:bg-[#E7A16D]"
            >
              {cap}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Link */}
      <div className="mt-6 border-t border-[#E7A16D]/20 pt-4">
        <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#FFFFFF] transition-colors duration-200 group-hover:text-[#E7A16D] group-active:text-[#E7A16D]">
          <span>Explore service</span>
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-300 group-hover:translate-x-1.5 group-active:translate-x-1.5"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </Link>
  );
}

export default function ServicesClient({ services }: ServicesClientProps) {
  return (
    <main className="services-font relative min-h-screen bg-[#F5F2ED] text-[#0B0A08]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700;900&family=Source+Sans+3:wght@200;300;400;600;700&display=swap");

        .services-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .services-hero-marker {
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
          text-shadow: 3px 3px 0px rgba(167, 93, 32, 0.14);
        }

        .services-grid-surface {
          background-color: #F5F2ED;
          background-image:
            radial-gradient(circle at 90% 80%, rgba(231, 161, 109, 0.22) 0%, rgba(240, 212, 187, 0.14) 28%, rgba(245, 242, 237, 0) 58%),
            linear-gradient(to right, rgba(11, 10, 8, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(11, 10, 8, 0.04) 1px, transparent 1px);
          background-size: 100% 100%, 72px 72px, 72px 72px;
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="services-grid-surface relative -mt-32 overflow-hidden border-b border-[#F0D4BB] px-4 pt-36 pb-14 sm:px-6 sm:pt-40 sm:pb-16 lg:px-12">
        {/* Hero Background Image — put your image in public/services-hero.webp or change the src path */}
        <img
          src="/services-hero.webp"
          alt="Services hero background"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-100"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F5F2ED]/60 via-[#F5F2ED]/40 to-[#F5F2ED]/75"
        />

        <div className="relative z-10 mx-auto max-w-[920px] text-center">
          <h1 className="services-hero-marker text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B0A08] sm:text-[60px] lg:text-[70px]">
            Our <span className="text-[#E7A16D]">Services</span>
          </h1>

          <p className="mx-auto mt-5 max-w-[680px] text-[17px] leading-[1.6] text-[#0B0A08]/80 sm:text-[24px]">
            A complete suite of creative and technical services to build,
            launch, and grow your brand.
          </p>
        </div>
      </section>

      {/* 6 SERVICES 3x2 GRID */}
      <section className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {services.map((service, idx) => (
            <ServiceCard
              key={service.id}
              service={service}
              delayMs={idx * 70}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
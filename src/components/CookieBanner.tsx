"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const CONSENT_STORAGE_KEY = "bz_cookie_consent";

export interface CookiePreferences {
  necessary: true;
  analytics: boolean;
  preferences: boolean;
  marketing: boolean;
  status: "accepted" | "rejected";
  updatedAt: string;
}

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!saved) {
        setIsVisible(true);
        return;
      }
      const parsed = JSON.parse(saved) as CookiePreferences;
      if (parsed.status !== "accepted" && parsed.status !== "rejected") {
        setIsVisible(true);
      }
    } catch {
      setIsVisible(true);
    }
  }, []);

  function saveConsent(status: "accepted" | "rejected") {
    const allowOptional = status === "accepted";
    const payload: CookiePreferences = {
      necessary: true,
      analytics: allowOptional,
      preferences: allowOptional,
      marketing: allowOptional,
      status,
      updatedAt: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors in restricted browser contexts
    }

    window.dispatchEvent(
      new CustomEvent("bz:cookie-consent-updated", {
        detail: payload,
      })
    );

    setIsVisible(false);
  }

  if (!isVisible) return null;

  return (
    <aside
      role="dialog"
      aria-live="polite"
      aria-label="Cookie preferences"
      className="fixed inset-x-0 bottom-0 z-50 px-3 pb-3 sm:px-6 sm:pb-4"
    >
      <div className="mx-auto max-w-[1240px] overflow-hidden rounded-[14px] border border-[#F0D4BB] bg-[#FFFFFF] shadow-[0_16px_40px_rgba(42,26,16,0.16)]">
        {/* Top Espresso Accent Bar */}
        <div className="h-[3px] w-full bg-[#2A1A10]" />

        <div className="flex flex-col justify-between gap-3.5 px-4 py-3.5 sm:px-6 sm:py-4 lg:flex-row lg:items-center lg:gap-8">
          {/* Left Copy */}
          <div className="max-w-[820px]">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E7A16D]" />
              <h2 className="text-[15px] font-semibold leading-tight text-[#0B0A08] sm:text-[16px]">
                We value your privacy
              </h2>
            </div>

            <p className="mt-1 text-[13px] leading-[1.45] text-[#0B0A08]/75 sm:text-[13.5px]">
              BlackZero Technologies uses cookies to ensure platform security,
              remember your workspace preferences, and analyze site performance.
              Review our{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-[#2A1A10] underline decoration-[#A75D20] underline-offset-4 hover:text-[#A75D20] active:text-[#A75D20]"
              >
                Privacy Policy
              </Link>{" "}
              for full details.
            </p>
          </div>

          {/* Right Action Controls */}
          <div className="flex w-full shrink-0 flex-col gap-2 sm:w-auto sm:flex-row sm:items-center sm:gap-2.5">
            <button
              type="button"
              onClick={() => saveConsent("rejected")}
              className="w-full cursor-pointer rounded-[7px] border border-[#F0D4BB] bg-[#FFFFFF] px-4 py-2.5 text-[13px] font-semibold text-[#0B0A08] transition-colors duration-200 hover:border-[#2A1A10] hover:bg-[#2A1A10] hover:text-white active:border-[#2A1A10] active:bg-[#2A1A10] active:text-white sm:w-auto sm:py-2"
            >
              Reject All
            </button>

            <button
              type="button"
              onClick={() => saveConsent("accepted")}
              className="w-full cursor-pointer rounded-[7px] bg-[#A75D20] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_4px_12px_rgba(167,93,32,0.28)] transition-colors duration-200 hover:bg-[#E7A16D] active:bg-[#E7A16D] sm:w-auto sm:py-2"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
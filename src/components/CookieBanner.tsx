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
      className="fixed inset-x-0 bottom-0 z-50 px-4 pb-3 sm:px-6 sm:pb-4"
    >
      <div className="mx-auto max-w-[1240px] overflow-hidden rounded-[14px] border border-[#dcdcdc] bg-white shadow-[0_16px_40px_rgba(0,24,69,0.14)]">
        {/* Top Navy Accent Bar */}
        <div className="h-[3px] w-full bg-[#001845]" />

        <div className="flex flex-col justify-between gap-3.5 px-5 py-3.5 sm:px-6 sm:py-4 lg:flex-row lg:items-center lg:gap-8">
          {/* Left Copy */}
          <div className="max-w-[820px]">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B5B]" />
              <h2 className="text-[15px] font-semibold leading-tight text-[#001845] sm:text-[16px]">
                We value your privacy
              </h2>
            </div>

            <p className="mt-1 text-[13px] leading-[1.45] text-[#4a4a4a] sm:text-[13.5px]">
              BlackZero Technologies uses cookies to ensure platform security,
              remember your workspace preferences, and analyze site performance.
              Review our{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-[#001845] underline decoration-[#FF6B5B] underline-offset-4 hover:text-[#FF6B5B]"
              >
                Privacy Policy
              </Link>{" "}
              for full details.
            </p>
          </div>

          {/* Right Action Controls */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => saveConsent("rejected")}
              className="cursor-pointer rounded-[7px] border border-[#d0d0d0] bg-white px-4 py-2 text-[13px] font-semibold text-[#001845] transition-colors duration-200 hover:border-[#001845] hover:bg-[#001845] hover:text-white"
            >
              Reject All
            </button>

            <button
              type="button"
              onClick={() => saveConsent("accepted")}
              className="cursor-pointer rounded-[7px] bg-[#FF6B5B] px-5 py-2 text-[13px] font-semibold text-white shadow-[0_4px_12px_rgba(255,107,91,0.25)] transition-colors duration-200 hover:bg-[#f25a49]"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  analyzeContent,
  generateReportData,
  type AnalysisResult,
} from "../lib/detectionEngine";
import {
  validateFile,
  fileToBuffer,
  getFileExtension,
} from "../lib/fileParser";
import { parseFileServer } from "../app/actions/fileActions";
import { generatePDF } from "../lib/pdfGenerator";

const DETECTION_METHODS: string[] = [
  "Transition Analysis",
  "Vocabulary Patterns",
  "Writing Structure",
  "Sentence Syntax",
  "Punctuation Marks",
  "Word Repetition",
  "Phrase Database",
  "Reference Matching",
  "Citation Formats",
  "Content Hashing",
  "N-gram Analysis",
];

export default function AiContentDetectorClient() {
  const [activeTab, setActiveTab] = useState<"paste" | "upload">("paste");
  const [content, setContent] = useState<string>("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadError, setUploadError] = useState<string>("");
  const [isParsingFile, setIsParsingFile] = useState<boolean>(false);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState<boolean>(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Feedback form state
  const [fbName, setFbName] = useState<string>("");
  const [fbEmail, setFbEmail] = useState<string>("");
  const [fbMessage, setFbMessage] = useState<string>("");
  const [fbSubmitting, setFbSubmitting] = useState<boolean>(false);
  const [fbStatus, setFbStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const stats = useMemo(() => {
    const trimmed = content.trim();
    const characters = content.length;
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    return { characters, words };
  }, [content]);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    setUploadError("");
    setResult(null);
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateFile(file);
    if (!validation.valid) {
      setUploadError(validation.error || "Invalid file.");
      return;
    }

    setUploadedFile(file);
    setIsParsingFile(true);

    try {
      const bytes = await fileToBuffer(file);
      const ext = getFileExtension(file.name);
      const parsed = await parseFileServer(bytes, file.name, ext);

      if (!parsed.success) {
        setUploadError(parsed.error);
        setUploadedFile(null);
      } else {
        setContent(parsed.text);
        setActiveTab("paste");
      }
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : "Failed to parse uploaded file."
      );
      setUploadedFile(null);
    } finally {
      setIsParsingFile(false);
    }
  }

  function handleClear() {
    setContent("");
    setUploadedFile(null);
    setUploadError("");
    setResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handleStartAnalysis() {
    if (!content.trim() || isAnalyzing || isParsingFile) return;

    setIsAnalyzing(true);
    setResult(null);

    setTimeout(() => {
      const analysis = analyzeContent(content);
      setResult(analysis);
      setIsAnalyzing(false);
    }, 300);
  }

  async function handleDownloadPdf() {
    if (!result || isDownloadingPdf) return;
    setIsDownloadingPdf(true);
    try {
      const reportData = generateReportData(result);
      await generatePDF(result, reportData);
    } finally {
      setIsDownloadingPdf(false);
    }
  }

  async function handleFeedbackSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (fbSubmitting) return;
    setFbStatus(null);

    if (!fbName.trim() || !fbEmail.trim() || !fbMessage.trim()) {
      setFbStatus({
        type: "error",
        text: "Please fill in your name, email, and feedback message.",
      });
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setFbStatus({
        type: "error",
        text: "Form configuration is missing. Please email info@blackzero.org directly.",
      });
      return;
    }

    setFbSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `AI Content Detector Feedback from ${fbName.trim()}`,
          from_name: "BlackZero Technologies Website",
          replyto: fbEmail.trim(),
          name: fbName.trim(),
          email: fbEmail.trim(),
          service: "AI Content Detector",
          message: fbMessage.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Submission failed");
      }

      setFbStatus({
        type: "success",
        text: `Thank you, ${fbName.trim()}. We have received your feedback at BlackZero Technologies and will follow up at ${fbEmail.trim()} if needed.`,
      });
      setFbName("");
      setFbEmail("");
      setFbMessage("");
    } catch (err) {
      console.error("Web3Forms feedback submission error:", err);
      setFbStatus({
        type: "error",
        text:
          err instanceof Error && err.message
            ? err.message
            : "Unable to send your feedback right now. Please try again or email info@blackzero.org directly.",
      });
    } finally {
      setFbSubmitting(false);
    }
  }

  const canAnalyze = content.trim().length > 0 && !isParsingFile;

  return (
    <main className="erp-font relative -mt-32 min-h-screen overflow-x-hidden bg-[#F5F2ED] pt-36 pb-24 text-[#0B0A08] sm:pt-36 sm:pb-32">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Dancing+Script:wght@500;600;700&family=Gloria+Hallelujah&family=Inter:wght@300;400;500;600;700&family=Kalam:wght@400;700&family=Londrina+Solid:wght@400;900&family=Merriweather:wght@400;700;900&family=Modak&family=Source+Sans+3:wght@200;300;400;600;700&family=Titan+One&display=swap");

        .erp-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .erp-hero-marker {
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
          text-shadow: 3px 3px 0px rgba(167, 93, 32, 0.14);
        }

        .erp-editorial-copy {
          font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        @keyframes laserSweep {
          0% {
            transform: translateY(-100%);
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          85% {
            opacity: 1;
          }
          100% {
            transform: translateY(420px);
            opacity: 0;
          }
        }

        @keyframes pulseOrbit {
          0%, 100% {
            transform: scale(1);
            opacity: 0.7;
          }
          50% {
            transform: scale(1.08);
            opacity: 1;
          }
        }

        .forensic-laser-scan {
          animation: laserSweep 2.4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        .forensic-orbit-pulse {
          animation: pulseOrbit 3.6s ease-in-out infinite;
        }
      `}</style>

      {/* Architectural Coordinate Grid Backdrop */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(rgba(167, 93, 32, 0.14) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-65 [mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_82%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1260px] px-4 sm:px-20 lg:px-32">
        {/* TOP HERO HEADER WITH ERP SIGNATURE MARKER TYPOGRAPHY */}
        <div className="relative mx-auto max-w-[960px] text-center">
          {/* Permanent Marker Two-Tone Display Headline with Coral Brush Highlight */}
          <h1 className="erp-hero-marker mt-0 text-[36px] leading-[1.12] tracking-[0.02em] text-[#0B0A08] sm:text-[60px] lg:text-[70px]">
            AI Content{" "}
            <span className="relative inline-block px-2 text-[#0B0A08]">
              <svg
                aria-hidden="true"
                viewBox="0 0 320 68"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -inset-x-2 top-1/2 -z-10 h-[86%] w-[calc(100%+16px)] -translate-y-1/2"
              >
                <path
                  d="M8 20 C 90 10, 230 9, 312 17 L 306 53 C 220 59, 85 57, 12 50 Z"
                  fill="#A75D20"
                />
              </svg>
              <span>Detector</span>
            </span>
          </h1>

          {/* Subheadline with Espresso Brush Underline */}
          <p className="erp-editorial-copy mt-5 text-[18px] font-medium text-[#0B0A08]/80 sm:text-[22px]">
            AI &amp; Plagiarism Detection with{" "}
            <span className="relative inline-block font-bold text-[#A75D20]">
              <span>100% Genuine Analysis</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 240 16"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-2 left-0 h-2.5 w-full"
              >
                <path
                  d="M4 10 Q 120 3, 236 11"
                  fill="none"
                  stroke="#2A1A10"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </p>

          <p className="erp-editorial-copy mt-3.5 text-[13.5px] font-normal text-[#0B0A08]/65 sm:text-[14.5px]">
            Using 11 Advanced Detection Algorithms &bull; Professional-Grade
            Accuracy
          </p>
        </div>

        {/* AVANT-GARDE ASYMMETRIC FORENSIC WORKSPACE */}
        <div className="erp-editorial-copy relative mt-12">
          <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
            {/* LEFT STAGE (8 COLS): ARCHITECTURAL ESPRESSO FORENSIC CONSOLE */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-[22px] border-2 border-[#2A1A10] bg-[#2A1A10] p-4 text-white shadow-[0_28px_70px_rgba(42,26,16,0.24)] sm:p-8 lg:col-span-8">
              {/* Top Corner Blueprint Crosshairs */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 h-5 w-5 border-t-2 border-r-2 border-[#E7A16D]/70"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b-2 border-l-2 border-[#E7A16D]/70"
              />

              <div>
                {/* Top Navigation Rail with Floating Pill Switcher */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-5">
                  <div className="inline-flex w-full justify-between rounded-full border border-white/15 bg-[#1B100A] p-1 sm:w-auto sm:justify-start">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab("paste");
                        setUploadError("");
                      }}
                      className={`relative flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-semibold transition-all duration-200 sm:flex-none sm:px-5 sm:text-[13.5px] ${
                        activeTab === "paste"
                          ? "bg-[#A75D20] text-white shadow-[0_6px_16px_rgba(167,93,32,0.4)]"
                          : "text-white/75 hover:text-white active:text-white"
                      }`}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                      <span>Paste Content</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab("upload");
                        setUploadError("");
                      }}
                      className={`relative flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-semibold transition-all duration-200 sm:flex-none sm:px-5 sm:text-[13.5px] ${
                        activeTab === "upload"
                          ? "bg-[#A75D20] text-white shadow-[0_6px_16px_rgba(167,93,32,0.4)]"
                          : "text-white/75 hover:text-white active:text-white"
                      }`}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="#E7A16D"
                        stroke="#F0D4BB"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                      </svg>
                      <span>Upload Document</span>
                    </button>
                  </div>

                  {/* Live Telemetry Status Indicator */}
                  <div className="flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#F5F2ED]">
                    <span className="forensic-orbit-pulse h-2 w-2 rounded-full bg-[#E7A16D]" />
                    <span>11 ALGORITHMS READY</span>
                  </div>
                </div>

                {/* Tab Body */}
                {activeTab === "paste" ? (
                  <div className="mt-6">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="detector-textarea"
                        className="block text-[14px] font-semibold text-[#F5F2ED]"
                      >
                        Paste your content below
                      </label>
                      {uploadedFile && (
                        <span className="text-[12px] font-medium text-[#E7A16D]">
                          Loaded: {uploadedFile.name}
                        </span>
                      )}
                    </div>

                    <div className="relative mt-3 overflow-hidden rounded-[14px]">
                      {isAnalyzing && (
                        <div
                          aria-hidden="true"
                          className="forensic-laser-scan pointer-events-none absolute inset-x-0 top-0 z-20 h-1 bg-gradient-to-r from-transparent via-[#E7A16D] to-transparent shadow-[0_0_20px_4px_rgba(231,161,109,0.85)]"
                        />
                      )}

                      <textarea
                        id="detector-textarea"
                        value={content}
                        onChange={(e) => {
                          setContent(e.target.value);
                          if (result) setResult(null);
                        }}
                        placeholder="Paste your essay, article, or document content here... (Max 5MB recommended)"
                        rows={13}
                        className="block w-full resize-none rounded-[14px] border-2 border-white/15 bg-[#1B100A] p-4.5 text-[14.5px] leading-[1.68] text-white placeholder-white/40 transition-colors focus:border-[#E7A16D] focus:outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="mt-6">
                    <label className="block text-[14px] font-semibold text-[#F5F2ED]">
                      Upload document for analysis
                    </label>

                    <div
                      onClick={() => fileInputRef.current?.click()}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          fileInputRef.current?.click();
                        }
                      }}
                      className="relative mt-3 flex min-h-[304px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[14px] border-2 border-dashed border-[#E7A16D]/65 bg-[#1B100A] px-6 py-10 text-center transition-all hover:border-[#E7A16D] hover:bg-[#22140C] active:border-[#E7A16D] active:bg-[#22140C]"
                    >
                      {(isAnalyzing || isParsingFile) && (
                        <div
                          aria-hidden="true"
                          className="forensic-laser-scan pointer-events-none absolute inset-x-0 top-0 z-20 h-1 bg-gradient-to-r from-transparent via-[#E7A16D] to-transparent shadow-[0_0_20px_4px_rgba(231,161,109,0.85)]"
                        />
                      )}

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.docx,.doc,.txt,.md"
                        onChange={handleFileChange}
                        className="hidden"
                      />

                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E7A16D]/40 bg-[#A75D20]/20 text-[#E7A16D]">
                        <svg
                          width="26"
                          height="26"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="17 8 12 3 7 8" />
                          <line x1="12" y1="3" x2="12" y2="15" />
                        </svg>
                      </div>

                      {isParsingFile ? (
                        <div className="mt-4">
                          <p className="text-[15px] font-bold text-white">
                            Extracting text from document...
                          </p>
                          <p className="mt-1 text-[12.5px] text-white/70">
                            Server-side parser is reading your file
                          </p>
                        </div>
                      ) : uploadedFile ? (
                        <div className="mt-4">
                          <p className="text-[15px] font-bold text-white">
                            {uploadedFile.name}
                          </p>
                          <p className="mt-1 text-[12.5px] text-white/70">
                            {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB
                            &bull; Click to replace file
                          </p>
                        </div>
                      ) : (
                        <div className="mt-4">
                          <p className="text-[15px] font-bold text-white">
                            Click to choose a file or drag &amp; drop here
                          </p>
                          <p className="mt-1 text-[12.5px] text-white/60">
                            Supports PDF, DOCX, TXT, MD &bull; Up to 50MB
                          </p>
                        </div>
                      )}

                      {uploadError && (
                        <p className="mt-3 text-[12.5px] font-semibold text-[#E7A16D]">
                          {uploadError}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div>
                {/* Telemetry Metadata Bar */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/12 pb-4 text-[12.5px]">
                  <div className="flex items-center gap-2.5 text-white/80">
                    <span
                      aria-hidden="true"
                      className="inline-flex items-end gap-[2px]"
                    >
                      <span className="h-2.5 w-1 rounded-[1px] bg-[#F0D4BB]" />
                      <span className="h-3.5 w-1 rounded-[1px] bg-[#E7A16D]" />
                      <span className="h-2 w-1 rounded-[1px] bg-[#A75D20]" />
                    </span>
                    <span>
                      <strong className="font-bold text-white">
                        {stats.characters}
                      </strong>{" "}
                      characters &bull;{" "}
                      <strong className="font-bold text-white">
                        {stats.words}
                      </strong>{" "}
                      words
                    </span>
                  </div>

                  <span className="rounded-md bg-white/10 px-2.5 py-0.5 font-mono text-[11.5px] font-semibold text-[#F5F2ED]">
                    Max: 50MB
                  </span>
                </div>

                {/* Primary Action Bar */}
                <div className="mt-5 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleStartAnalysis}
                    disabled={!canAnalyze || isAnalyzing}
                    className={`flex flex-1 items-center justify-center gap-2.5 rounded-[12px] py-3.5 text-[14.5px] font-bold tracking-wide transition-all duration-200 ${
                      canAnalyze
                        ? "cursor-pointer bg-[#A75D20] text-white shadow-[0_12px_28px_rgba(167,93,32,0.38)] hover:-translate-y-0.5 hover:bg-[#E7A16D] active:-translate-y-0.5 active:bg-[#E7A16D]"
                        : "cursor-not-allowed bg-white/10 text-white/45"
                    }`}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <span>
                      {isAnalyzing
                        ? "Running 11 Detection Algorithms..."
                        : "Start Analysis"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Clear content"
                    title="Clear content"
                    className="flex h-[50px] w-[54px] shrink-0 cursor-pointer items-center justify-center rounded-[12px] border border-white/15 bg-[#1B100A] text-white/70 transition-colors hover:border-[#E7A16D] hover:text-[#E7A16D] active:border-[#E7A16D] active:text-[#E7A16D]"
                  >
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      <line x1="10" y1="11" x2="10" y2="17" />
                      <line x1="14" y1="11" x2="14" y2="17" />
                    </svg>
                  </button>
                </div>

                {/* Interactive Forensic Verification Report */}
                {result && (
                  <div className="mt-6 rounded-[14px] border border-[#E7A16D]/55 bg-[#1B100A] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 pb-3">
                      <div>
                        <div className="font-mono text-[11px] font-bold tracking-wider text-[#E7A16D] uppercase">
                          11-Algorithm Verification Report
                        </div>
                        <div className="mt-0.5 text-[15.5px] font-bold text-white">
                          {result.sentences.length} Sentences Analyzed &bull;{" "}
                          {Math.round(result.confidence * 100)}% Sample
                          Confidence
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleDownloadPdf}
                        disabled={isDownloadingPdf}
                        className="cursor-pointer rounded-full bg-[#A75D20] px-3.5 py-1.5 text-[12px] font-bold text-white transition-colors hover:bg-[#E7A16D] active:bg-[#E7A16D] disabled:opacity-50"
                      >
                        {isDownloadingPdf
                          ? "Generating PDF..."
                          : "Download PDF Report"}
                      </button>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <div className="rounded-[10px] border border-white/10 bg-[#2A1A10] p-3.5">
                        <div className="flex items-center justify-between text-[12.5px]">
                          <span className="flex items-center gap-2 font-semibold text-[#F87171]">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
                            AI-Generated Score
                          </span>
                          <span className="font-bold text-white">
                            {result.aiPercentage}%
                          </span>
                        </div>
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                          <div
                            style={{ width: `${result.aiPercentage}%` }}
                            className="h-full rounded-full bg-[#EF4444]"
                          />
                        </div>
                      </div>

                      <div className="rounded-[10px] border border-white/10 bg-[#2A1A10] p-3.5">
                        <div className="flex items-center justify-between text-[12.5px]">
                          <span className="flex items-center gap-2 font-semibold text-[#E7A16D]">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#A75D20]" />
                            Plagiarism Risk Score
                          </span>
                          <span className="font-bold text-white">
                            {result.plagiarismPercentage}%
                          </span>
                        </div>
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                          <div
                            style={{ width: `${result.plagiarismPercentage}%` }}
                            className="h-full rounded-full bg-[#A75D20]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Sentence-by-Sentence Color-Coded Breakdown */}
                    {result.sentences.length > 0 && (
                      <div className="mt-4 rounded-[10px] border border-white/10 bg-[#2A1A10] p-4">
                        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-white/75">
                          <span className="font-semibold text-white">
                            Highlighted Sentence Breakdown
                          </span>
                          <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1.5">
                              <span className="h-2 w-2 rounded-full bg-[#EF4444]" />
                              AI-Generated
                            </span>
                            <span className="flex items-center gap-1.5">
                              <span className="h-2 w-2 rounded-full bg-[#A75D20]" />
                              Copy-Pasted
                            </span>
                          </div>
                        </div>

                        <p className="max-h-56 overflow-y-auto text-[13px] leading-[1.75] text-white/90">
                          {result.sentences.map((s, idx) => (
                            <span
                              key={idx}
                              title={
                                s.reasons.length > 0
                                  ? s.reasons.join(" • ")
                                  : "Original sentence"
                              }
                              className={
                                s.type === "ai-generated"
                                  ? "mr-1 rounded bg-[#DC2626] px-1.5 py-0.5 text-white"
                                  : s.type === "plagiarized"
                                    ? "mr-1 rounded bg-[#A75D20] px-1.5 py-0.5 text-white"
                                    : "mr-1"
                              }
                            >
                              {s.text}
                            </span>
                          ))}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT STAGE (4 COLS): ESPRESSO ARCHITECTURAL ALGORITHM MATRIX */}
            <aside className="flex flex-col justify-between rounded-[22px] border-2 border-[#2A1A10] bg-[#2A1A10] p-6 text-white shadow-[0_28px_70px_rgba(42,26,16,0.24)] sm:p-7 lg:col-span-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="#E7A16D"
                    stroke="#F0D4BB"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                  <h2 className="text-[16px] font-bold text-white">
                    Detection Methods
                  </h2>
                </div>

                {/* 11 Algorithms Clean List */}
                <ul className="mt-5 space-y-2.5 border-b border-white/12 pb-6 text-[13.5px] text-[#F5F2ED]/90">
                  {DETECTION_METHODS.map((method) => (
                    <li key={method} className="flex items-center gap-2.5">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#E7A16D"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="shrink-0"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{method}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Two Explanation Cards */}
              <div className="mt-6 space-y-3.5">
                <div className="rounded-[14px] border border-white/12 bg-[#1B100A] p-4 shadow-[0_6px_18px_rgba(0,0,0,0.2)]">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
                    <h3 className="text-[13.5px] font-bold text-[#F87171]">
                      AI-Generated
                    </h3>
                  </div>
                  <p className="mt-1.5 text-[12.5px] leading-[1.55] text-white/75">
                    Detects formal patterns, transitions, and artificial writing
                    styles
                  </p>
                </div>

                <div className="rounded-[14px] border border-white/12 bg-[#1B100A] p-4 shadow-[0_6px_18px_rgba(0,0,0,0.2)]">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#A75D20]" />
                    <h3 className="text-[13.5px] font-bold text-[#E7A16D]">
                      Plagiarism Risk
                    </h3>
                  </div>
                  <p className="mt-1.5 text-[12.5px] leading-[1.55] text-white/75">
                    Identifies copied content and common phrases
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* FEEDBACK FORM SECTION (CLEAN CENTERED CARD SENDING DIRECTLY TO info@blackzero.org) */}
        <section className="erp-editorial-copy mt-20">
          <div className="mx-auto max-w-[680px]">
            <div className="text-center">
              <h2 className="text-[32px] leading-[1.18] font-bold tracking-[-0.02em] text-[#0B0A08] sm:text-[38px]">
                Send us your Feedback
              </h2>
              <p className="mt-2.5 text-[15.5px] font-normal text-[#0B0A08]/65 sm:text-[16.5px]">
                We&apos;d love to hear your thoughts on our AI Content Detector
                service
              </p>
            </div>

            <form
              onSubmit={handleFeedbackSubmit}
              className="mt-9 space-y-5 rounded-[18px] border border-[#F0D4BB] bg-[#FFFFFF] p-6 shadow-[0_14px_36px_rgba(11,10,8,0.06)] sm:p-9"
            >
              <div>
                <label
                  htmlFor="fb-name"
                  className="block text-[14px] font-semibold text-[#0B0A08]"
                >
                  Name <span className="text-[#A75D20]">*</span>
                </label>
                <input
                  id="fb-name"
                  type="text"
                  value={fbName}
                  onChange={(e) => setFbName(e.target.value)}
                  placeholder="Enter your name"
                  required
                  className="mt-2 w-full rounded-[10px] border border-[#F0D4BB] bg-[#F5F2ED]/50 px-4 py-3 text-[14.5px] text-[#0B0A08] placeholder-[#0B0A08]/40 outline-none transition-colors focus:border-[#A75D20] focus:ring-2 focus:ring-[#A75D20]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="fb-email"
                  className="block text-[14px] font-semibold text-[#0B0A08]"
                >
                  Email <span className="text-[#A75D20]">*</span>
                </label>
                <input
                  id="fb-email"
                  type="email"
                  value={fbEmail}
                  onChange={(e) => setFbEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="mt-2 w-full rounded-[10px] border border-[#F0D4BB] bg-[#F5F2ED]/50 px-4 py-3 text-[14.5px] text-[#0B0A08] placeholder-[#0B0A08]/40 outline-none transition-colors focus:border-[#A75D20] focus:ring-2 focus:ring-[#A75D20]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="fb-message"
                  className="block text-[14px] font-semibold text-[#0B0A08]"
                >
                  Feedback <span className="text-[#A75D20]">*</span>
                </label>
                <textarea
                  id="fb-message"
                  rows={5}
                  value={fbMessage}
                  onChange={(e) => setFbMessage(e.target.value)}
                  placeholder="Share your feedback or suggestions..."
                  required
                  className="mt-2 w-full resize-none rounded-[10px] border border-[#F0D4BB] bg-[#F5F2ED]/50 p-4 text-[14.5px] leading-[1.6] text-[#0B0A08] placeholder-[#0B0A08]/40 outline-none transition-colors focus:border-[#A75D20] focus:ring-2 focus:ring-[#A75D20]/15"
                />
              </div>

              {fbStatus && (
                <div
                  className={`rounded-[10px] border px-4 py-3 text-[13.5px] font-medium ${
                    fbStatus.type === "success"
                      ? "border-[#10B981]/30 bg-[#ECFDF5] text-[#065F46]"
                      : "border-[#EF4444]/30 bg-[#FEF2F2] text-[#991B1B]"
                  }`}
                >
                  {fbStatus.text}
                </div>
              )}

              <button
                type="submit"
                disabled={fbSubmitting}
                className="w-full cursor-pointer rounded-[10px] bg-[#A75D20] py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(167,93,32,0.24)] transition-colors duration-200 hover:bg-[#E7A16D] active:bg-[#E7A16D] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {fbSubmitting ? "Sending Feedback..." : "Send Feedback"}
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}
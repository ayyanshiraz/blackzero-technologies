import type { Metadata } from "next";
import AiContentDetectorClient from "../../../components/AiContentDetectorClient";

export const metadata: Metadata = {
  title:
    "BlackZero AI Content Detector | AI & Plagiarism Detection with 100% Genuine Analysis",
  description:
    "BlackZero AI Content Detector analyzes essays, articles, and uploaded documents using 11 advanced detection algorithms to identify AI-generated patterns and plagiarism risk.",
  keywords: [
    "BlackZero AI Content Detector",
    "AI & Plagiarism Detection",
    "11 Advanced Detection Algorithms",
    "AI-Generated Text Detector",
    "Plagiarism Checker",
    "N-gram Analysis",
  ],
  openGraph: {
    title: "BlackZero AI Content Detector | AI & Plagiarism. Verified",
    description:
      "Analyze pasted text or documents up to 50MB across 11 advanced algorithms—from transition analysis and sentence syntax to n-gram and reference matching.",
    url: "https://www.blackzero.org/products/ai-content-detector",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://www.blackzero.org/products/ai-content-detector",
  },
};

export default function AiContentDetectorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "BlackZero AI Content Detector",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Cloud, REST API",
    url: "https://www.blackzero.org/ai-content-detector",
    provider: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
    },
    description:
      "AI and plagiarism detection software using 11 advanced detection algorithms to flag AI-generated writing styles and copied content.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <AiContentDetectorClient />
    </>
  );
}
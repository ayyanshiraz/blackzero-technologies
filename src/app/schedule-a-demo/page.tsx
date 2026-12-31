import type { Metadata } from "next";
import ScheduleDemoClient from "../../components/ScheduleDemoClient";

export const metadata: Metadata = {
  title: "Schedule a Demo | BlackZero Technologies",
  description:
    "Book a personalized live walkthrough of BlackZero ERP, CRM, AI Auditor, and custom software solutions with our engineering team in Lahore.",
  alternates: {
    canonical: "https://www.blackzero.org/schedule-a-demo",
  },
};

export default function ScheduleADemoPage() {
  return <ScheduleDemoClient />;
}
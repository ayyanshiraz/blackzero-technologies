import type { Metadata } from "next";
import FutureStocksPredictionClient from "../../../components/FutureStocksPredictionClient";

export const metadata: Metadata = {
  title: "Future Stocks Prediction | BlackZero Technologies",
  description:
    "Analyze historical equity series, volatility patterns, and momentum indicators with interactive forecasting dashboards built for market research workflows using BlackZero Future Stocks Prediction.",
  keywords: [
    "Future Stocks Prediction",
    "BlackZero Stocks Prediction",
    "BZ-STK-06",
    "AI stock trend analytics",
    "Equity forecasting dashboard",
    "Volatility and signal indicators",
    "Finance software BlackZero",
  ],
  openGraph: {
    title: "Future Stocks Prediction (BZ-STK-06) | BlackZero Technologies",
    description:
      "AI-assisted market trend analytics with historical trend modeling, interactive chart forecasts, and volatility indicators.",
    url: "https://products.blackzero.org/future-stocks-prediction",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical: "https://products.blackzero.org/future-stocks-prediction",
  },
};

export interface StocksFeature {
  id: string;
  code: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface StocksMetric {
  label: string;
  value: string;
  detail: string;
}

const STOCKS_METRICS: StocksMetric[] = [
  {
    label: "DATA MODELING",
    value: "Multi-Year",
    detail: "Historical equity series analyzed across custom lookback windows",
  },
  {
    label: "FORECAST CHARTS",
    value: "Interactive",
    detail: "Visual trend projections with zoom, comparison, and range filters",
  },
  {
    label: "SIGNAL SUITE",
    value: "15+",
    detail: "Momentum, moving average, and volatility indicators built in",
  },
  {
    label: "RESEARCH EXPORTS",
    value: "1-Click",
    detail: "Clean CSV and report snapshots for internal finance teams",
  },
];

const STOCKS_FEATURES: StocksFeature[] = [
  {
    id: "feat-trend-modeling",
    code: "MOD // 01",
    title: "Historical Trend Modeling",
    description:
      "Process multi-year price histories, moving averages, and seasonal cycles to identify recurring market regimes and support data-driven research workflows.",
    highlights: [
      "Configurable short-, mid-, and long-term windows",
      "Baseline vs. projected curve overlays",
      "Clean OHLCV data ingestion support",
    ],
  },
  {
    id: "feat-interactive-charts",
    code: "MOD // 02",
    title: "Interactive Chart Forecasts",
    description:
      "Explore projected price bands and confidence ranges through responsive charts designed for side-by-side ticker comparison and scenario reviews.",
    highlights: [
      "Dynamic hover tooltips and range sliders",
      "Upper and lower variance band visualization",
      "Side-by-side watchlist comparisons",
    ],
  },
  {
    id: "feat-volatility",
    code: "MOD // 03",
    title: "Volatility & Signal Indicators",
    description:
      "Surface sudden volume spikes, momentum shifts, and rolling volatility alerts so analysts can quickly review changing market conditions.",
    highlights: [
      "RSI, MACD, and rolling standard deviation views",
      "Trend strength & breakout signal tags",
      "Custom threshold alert configurations",
    ],
  },
  {
    id: "feat-reports",
    code: "MOD // 04",
    title: "Research Dashboards & Exports",
    description:
      "Compile ticker summaries, backtest notes, and forecast tables into clean exportable files for team reviews, presentations, or financial modeling.",
    highlights: [
      "Organized ticker watchlists and folders",
      "CSV & PDF summary export options",
      "Smooth pairing with BlackZero Finance tools",
    ],
  },
];

export default function FutureStocksPredictionPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "BlackZero Future Stocks Prediction",
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web, Cloud, Dedicated Hosting",
    url: "https://products.blackzero.org/future-stocks-prediction",
    provider: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
    },
    description:
      "AI-assisted market trend analytics platform with historical trend modeling, interactive chart forecasts, and volatility and signal indicators.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <FutureStocksPredictionClient
        metrics={STOCKS_METRICS}
        features={STOCKS_FEATURES}
      />
    </>
  );
}
import type { Metadata } from "next";
import LaplaceMathematicsEquationSolverClient from "../../../components/LaplaceMathematicsEquationSolverClient";

export const metadata: Metadata = {
  title: "Laplace Mathematics Equation Solver | BlackZero Technologies",
  description:
    "Compute forward and inverse Laplace transforms and solve differential equations with clear step-by-step derivations designed for students, engineers, and researchers.",
  keywords: [
    "Laplace Mathematics Equation Solver",
    "BlackZero Laplace Solver",
    "BZ-MTH-05",
    "Laplace transform calculator",
    "Inverse Laplace transform",
    "Differential equation solver",
    "Engineering math software",
  ],
  openGraph: {
    title:
      "Laplace Mathematics Equation Solver (BZ-MTH-05) | BlackZero Technologies",
    description:
      "Symbolic forward and inverse Laplace transforms with step-by-step solutions and engineering ODE support.",
    url: "https://products.blackzero.org/laplace-mathematics-equation-solver",
    siteName: "BlackZero Technologies",
    type: "website",
  },
  alternates: {
    canonical:
      "https://products.blackzero.org/laplace-mathematics-equation-solver",
  },
};

export interface LaplaceFeature {
  id: string;
  code: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface LaplaceMetric {
  label: string;
  value: string;
  detail: string;
}

const LAPLACE_METRICS: LaplaceMetric[] = [
  {
    label: "SOLVE SPEED",
    value: "Instant",
    detail: "Forward and inverse Laplace evaluations in milliseconds",
  },
  {
    label: "DERIVATIONS",
    value: "Step-by-Step",
    detail: "Clear intermediate algebra and partial fraction breakdowns",
  },
  {
    label: "ODE SUPPORT",
    value: "IVPs & ODEs",
    detail: "Handles initial-value problems and constant-coefficient equations",
  },
  {
    label: "ACCESSIBILITY",
    value: "Offline",
    detail: "Reliable computation for classrooms, labs, and research",
  },
];

const LAPLACE_FEATURES: LaplaceFeature[] = [
  {
    id: "feat-transforms",
    code: "MOD // 01",
    title: "Forward & Inverse Transforms",
    description:
      "Convert time-domain functions f(t) into s-domain expressions F(s) and invert complex rational expressions back to time-domain solutions effortlessly.",
    highlights: [
      "Polynomial, exponential & trig transform pairs",
      "Partial fraction decomposition & completing the square",
      "Unit step and Dirac delta function support",
    ],
  },
  {
    id: "feat-steps",
    code: "MOD // 02",
    title: "Step-by-Step Derivations",
    description:
      "Follow every transformation rule, shift property, and algebraic simplification cleanly so students and instructors can verify each intermediate step.",
    highlights: [
      "Linearity and frequency-shift rules explained",
      "Readable symbolic notation",
      "Built for coursework verification and tutoring",
    ],
  },
  {
    id: "feat-odes",
    code: "MOD // 03",
    title: "Engineering ODE Support",
    description:
      "Solve first- and second-order linear differential equations with initial conditions—ideal for RC/RL/RLC circuits, control systems, and signal analysis.",
    highlights: [
      "Built-in initial condition substitution",
      "Algebraic s-domain solution paths",
      "Transient and steady-state modeling",
    ],
  },
  {
    id: "feat-graphing",
    code: "MOD // 04",
    title: "2D/3D Visualization & History",
    description:
      "Visualize equation behavior, review previously solved expressions, and export clean results for lab reports, assignments, or research notes.",
    highlights: [
      "Clear visual plotting for solution curves",
      "Equation history & export options",
      "Offline-ready workflow for uninterrupted study",
    ],
  },
];

export default function LaplaceMathematicsEquationSolverPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "BlackZero Laplace Mathematics Equation Solver",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web, Cloud, Offline Mode",
    url: "https://products.blackzero.org/laplace-mathematics-equation-solver",
    provider: {
      "@type": "Organization",
      name: "BlackZero Technologies",
      url: "https://www.blackzero.org",
    },
    description:
      "Symbolic Laplace transform and differential equation solver with step-by-step derivations, engineering ODE support, and visualization tools.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LaplaceMathematicsEquationSolverClient
        metrics={LAPLACE_METRICS}
        features={LAPLACE_FEATURES}
      />
    </>
  );
}
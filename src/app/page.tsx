import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import CountUp from "@/components/CountUp";
import ThreeQuestionsCards from "@/components/ThreeQuestionsCards";
import HeroDashboard from "@/components/HeroDashboard";

export const metadata: Metadata = {
  title: "Brāv Buddies | Mobilization Intelligence for Emergency Response",
  description:
    "The AI-powered mobilization intelligence platform for emergency response commanders. Leveraging communication channels responders already use. Zero behavior change required.",
};

// TRACKED acronym data
const trackedItems = [
  { letter: "T", word: "Tactical" },
  { letter: "R", word: "Readiness" },
  { letter: "A", word: "Asset" },
  { letter: "C", word: "Coordination" },
  { letter: "K", word: "Key" },
  { letter: "E", word: "Emergency" },
  { letter: "D", word: "Data" },
];

// Who We Serve
const serveItems = [
  {
    label: "Beachhead Market",
    title: "Army National Guard",
    description:
      "Company and battalion commanders managing multi-unit mobilization across state lines and federal activations",
    highlight: true,
  },
  {
    label: "Expansion",
    title: "Wildfire & FEMA Response",
    description:
      "Multi-agency incident commanders coordinating crews, equipment, and mutual aid in rapidly evolving scenarios",
    highlight: false,
  },
  {
    label: "Expansion",
    title: "Volunteer Fire & EMS",
    description:
      "Departments with distributed, on-call rosters where availability and certification data is fragmented across systems",
    highlight: false,
  },
];

// Traction — prestigious framing, no emoji
const tractionItems = [
  {
    org: "George Washington University",
    award: "Pitch George Competition Winner",
    year: "2024",
    type: "Competition",
  },
  {
    org: "Johns Hopkins Technology Ventures",
    award: "Hopkins Ignite Fund Award",
    year: "2024",
    type: "Award",
  },
  {
    org: "National Science Foundation",
    award: "NSF Mid-Atlantic I-Corps",
    year: "2024",
    type: "Cohort",
  },
  {
    org: "U.S. Ignite",
    award: "AI for DMV Startups",
    year: "2024",
    type: "Cohort",
  },
  {
    org: "Johns Hopkins Alumni",
    award: "Hopkins Alumni Accelerator",
    year: "2026",
    type: "Accelerator · $5,000",
  },
];

// Market stats
const marketStats = [
  {
    stat: "450K+",
    label: "Army National Guard personnel across 54 states & territories",
  },
  {
    stat: "$1.26M",
    label: "ARR from a single state deployment at $15/user/month",
  },
  {
    stat: "$1.5B",
    label: "Global emergency management software market at ~9% CAGR",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ═══════════════════════════════════════════════════════════
          HERO
          Full-screen dark green section with headline left +
          animated dashboard mockup right
      ═══════════════════════════════════════════════════════════ */}
      <section
        className="relative min-h-screen bg-[#293533] flex items-center pt-16 md:pt-20 overflow-hidden"
        aria-labelledby="hero-headline"
      >
        {/* Layered radial glows */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <div
            className="absolute top-0 right-0 w-[60%] h-[70%] opacity-[0.07]"
            style={{
              background:
                "radial-gradient(ellipse at top right, #cbb26b 0%, transparent 65%)",
            }}
          />
          <div
            className="absolute bottom-0 left-0 w-[40%] h-[50%] opacity-[0.05]"
            style={{
              background:
                "radial-gradient(ellipse at bottom left, #40514e 0%, transparent 70%)",
            }}
          />
          {/* Subtle grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(#cbb26b 1px, transparent 1px), linear-gradient(90deg, #cbb26b 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* ── Left: copy ── */}
            <div>
              <FadeIn delay={0.1}>
                <div className="flex items-center gap-3 mb-8">
                  <div className="h-px w-8 bg-[#cbb26b]" aria-hidden="true" />
                  <p className="font-barlow-condensed text-xs tracking-[0.2em] uppercase text-[#cbb26b]">
                    Mobilization Intelligence Platform
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <h1
                  id="hero-headline"
                  className="font-alice text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-6xl text-white leading-[1.15] mb-6"
                >
                  The mobilization intelligence platform for emergency response{" "}
                  <span className="text-[#cbb26b]">commanders.</span>
                </h1>
              </FadeIn>

              <FadeIn delay={0.35}>
                <p className="font-barlow text-lg text-[#d8c691]/75 font-light leading-relaxed mb-10">
                  Leveraging the communication channels responders already use.{" "}
                  <strong className="font-medium text-[#d8c691]/90">
                    Zero behavior change required.
                  </strong>
                </p>
              </FadeIn>

              <FadeIn delay={0.5}>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#cbb26b] hover:bg-[#be9e45] text-[#293533] font-barlow font-semibold text-base rounded transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb26b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#293533]"
                  >
                    Request a Demo
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                      />
                    </svg>
                  </Link>
                  <Link
                    href="/solution"
                    className="inline-flex items-center justify-center px-8 py-3.5 border border-[#cbb26b]/60 text-[#cbb26b] hover:border-[#cbb26b] hover:bg-[#cbb26b]/8 font-barlow font-medium text-base rounded transition-all duration-200"
                  >
                    See How It Works
                  </Link>
                </div>
              </FadeIn>

              {/* Trust signal row */}
              <FadeIn delay={0.65}>
                <div className="mt-10 pt-8 border-t border-[#40514e]/60">
                  <p className="font-barlow-condensed text-[10px] tracking-[0.18em] uppercase text-[#576d69] mb-4">
                    Recognized by
                  </p>
                  <div className="flex flex-wrap gap-x-6 gap-y-2">
                    {["GWU", "Johns Hopkins", "NSF I-Corps", "U.S. Ignite"].map(
                      (org) => (
                        <span
                          key={org}
                          className="font-barlow text-xs text-[#d8c691]/50"
                        >
                          {org}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* ── Right: dashboard mockup ── */}
            <FadeIn delay={0.3} direction="left">
              <HeroDashboard />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          TRACKED BAR
      ═══════════════════════════════════════════════════════════ */}
      <section
        className="bg-[#40514e] border-y border-[#576d69]/20"
        aria-label="TRACKED framework"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-4 sm:grid-cols-7">
            {trackedItems.map((item, index) => (
              <div
                key={item.letter}
                className={`flex flex-col items-center py-5 sm:py-6 ${
                  index < trackedItems.length - 1
                    ? "sm:border-r border-[#576d69]/30"
                    : ""
                }`}
              >
                <span className="font-alice text-2xl sm:text-3xl text-[#cbb26b] leading-none mb-1.5">
                  {item.letter}
                </span>
                <span className="font-barlow-condensed text-[10px] sm:text-xs tracking-widest uppercase text-[#d8c691]/50">
                  {item.word}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THE PROBLEM
      ═══════════════════════════════════════════════════════════ */}
      <section
        className="bg-[#FAF7F2] py-20 lg:py-28"
        aria-labelledby="problem-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Copy */}
            <FadeIn>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-8 bg-[#cbb26b]" aria-hidden="true" />
                <p className="font-barlow-condensed text-xs tracking-[0.2em] uppercase text-[#cbb26b]">
                  The Problem
                </p>
              </div>
              <h2
                id="problem-heading"
                className="font-alice text-3xl sm:text-4xl lg:text-5xl text-[#293533] mb-6 leading-tight"
              >
                Coordination Failures Cost Lives
              </h2>
              <p className="font-barlow text-base sm:text-lg text-[#576d69] leading-relaxed">
                When emergency activation is triggered, commanders must rapidly
                answer three questions no existing system is designed to answer
                — managing hundreds of distributed personnel across multiple
                agencies with no unified view of who is available, qualified, or
                deployable.
              </p>
              <p className="font-barlow text-base sm:text-lg text-[#576d69] leading-relaxed mt-4">
                Today that requires manually chasing responses across leadership
                layers, turning a decision that should take minutes into a
                2–4 hour process.
              </p>
            </FadeIn>

            {/* Visual callout: time comparison */}
            <FadeIn delay={0.15} direction="left">
              <div className="space-y-4">
                {/* Current state */}
                <div className="bg-white border border-[#e8e2d9] rounded-lg p-6">
                  <p className="font-barlow-condensed text-xs tracking-widest uppercase text-[#576d69] mb-3">
                    Today&apos;s process
                  </p>
                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="font-alice text-4xl text-[#293533]">
                      2–4
                    </span>
                    <span className="font-barlow text-lg text-[#576d69]">
                      hours
                    </span>
                  </div>
                  <div className="space-y-2">
                    {[
                      "Manual calls down the chain of command",
                      "Spreadsheets & fragmented group chats",
                      "No real-time visibility for the commander",
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-2.5">
                        <svg
                          className="w-4 h-4 text-[#576d69]/40 mt-0.5 flex-shrink-0"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          aria-hidden="true"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <path
                            strokeLinecap="round"
                            d="M15 9l-6 6M9 9l6 6"
                          />
                        </svg>
                        <span className="font-barlow text-sm text-[#576d69]">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex justify-center" aria-hidden="true">
                  <svg
                    className="w-6 h-6 text-[#cbb26b]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 4v12m0 0l-4-4m4 4l4-4" stroke="currentColor" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 20l-4-4h8l-4 4z" />
                  </svg>
                </div>

                {/* With Brāv Buddies */}
                <div className="bg-[#293533] rounded-lg p-6 border border-[#cbb26b]/20">
                  <p className="font-barlow-condensed text-xs tracking-widest uppercase text-[#cbb26b] mb-3">
                    With Brāv Buddies
                  </p>
                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="font-alice text-4xl text-[#cbb26b]">
                      Minutes
                    </span>
                  </div>
                  <div className="space-y-2">
                    {[
                      "Responders reply via existing SMS",
                      "AI structures responses in real time",
                      "Commander sees live deployment picture",
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-2.5">
                        <svg
                          className="w-4 h-4 text-[#cbb26b] mt-0.5 flex-shrink-0"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span className="font-barlow text-sm text-[#d8c691]/80">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THREE QUESTIONS
      ═══════════════════════════════════════════════════════════ */}
      <section
        className="bg-[#293533] py-16 lg:py-20"
        aria-labelledby="three-questions-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex items-start gap-4 mb-10">
              <div className="w-0.5 h-12 bg-[#cbb26b] flex-shrink-0 mt-1" aria-hidden="true" />
              <h2
                id="three-questions-heading"
                className="font-alice text-xl sm:text-2xl text-white leading-snug"
              >
                Three questions every commander needs answered — instantly.
              </h2>
            </div>
          </FadeIn>
          <ThreeQuestionsCards />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          WHO WE SERVE
      ═══════════════════════════════════════════════════════════ */}
      <section
        className="bg-white py-20 lg:py-28"
        aria-labelledby="who-we-serve-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#cbb26b]" aria-hidden="true" />
              <p className="font-barlow-condensed text-xs tracking-[0.2em] uppercase text-[#cbb26b]">
                Who We Serve
              </p>
            </div>
            <h2
              id="who-we-serve-heading"
              className="font-alice text-3xl sm:text-4xl lg:text-5xl text-[#293533] mb-12 max-w-2xl leading-tight"
            >
              Built for Any Distributed, Time-Critical Response Organization
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {serveItems.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.12}>
                <div
                  className={`relative p-6 lg:p-8 h-full rounded-lg border flex flex-col ${
                    item.highlight
                      ? "border-[#cbb26b]/40 bg-[#293533]"
                      : "border-[#e8e2d9] bg-[#FAF7F2]"
                  }`}
                >
                  {item.highlight && (
                    <div
                      className="absolute top-0 left-0 right-0 h-0.5 bg-[#cbb26b] rounded-t-lg"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`inline-block font-barlow-condensed text-[10px] tracking-[0.18em] uppercase px-2.5 py-1 rounded mb-5 w-fit ${
                      item.highlight
                        ? "text-[#cbb26b] bg-[#cbb26b]/10"
                        : "text-[#576d69] bg-[#e8e2d9]"
                    }`}
                  >
                    {item.label}
                  </span>
                  <h3
                    className={`font-alice text-xl mb-3 ${
                      item.highlight ? "text-white" : "text-[#293533]"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`font-barlow text-sm leading-relaxed ${
                      item.highlight ? "text-[#d8c691]/70" : "text-[#576d69]"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Qualifying criteria */}
          <FadeIn>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 px-5 py-4 bg-[#FAF7F2] border border-[#e8e2d9] rounded-lg">
              <span className="font-barlow-condensed text-[10px] tracking-[0.18em] uppercase text-[#576d69] flex-shrink-0">
                3 qualifying criteria
              </span>
              <div className="hidden sm:block w-px h-4 bg-[#e8e2d9]" aria-hidden="true" />
              <div className="flex flex-wrap gap-x-6 gap-y-1.5">
                {[
                  "Distributed workforce",
                  "Time-critical coordination",
                  "Mixed-responder / multi-agency scenarios",
                ].map((criterion, i) => (
                  <span
                    key={criterion}
                    className="flex items-center gap-2 font-barlow text-sm text-[#293533]"
                  >
                    {i > 0 && (
                      <span className="hidden sm:block w-1 h-1 rounded-full bg-[#cbb26b]" aria-hidden="true" />
                    )}
                    {criterion}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          TRACTION & RECOGNITION
      ═══════════════════════════════════════════════════════════ */}
      <section
        className="bg-[#FAF7F2] py-20 lg:py-28"
        aria-labelledby="traction-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#cbb26b]" aria-hidden="true" />
              <p className="font-barlow-condensed text-xs tracking-[0.2em] uppercase text-[#cbb26b]">
                Traction & Recognition
              </p>
            </div>
            <h2
              id="traction-heading"
              className="font-alice text-3xl sm:text-4xl text-[#293533] mb-12 leading-tight"
            >
              Validated by Leading Institutions
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tractionItems.map((item, index) => (
              <FadeIn key={item.award} delay={index * 0.08}>
                <div className="group bg-white border border-[#e8e2d9] rounded-lg p-5 hover:border-[#cbb26b]/40 hover:shadow-sm transition-all duration-200">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    {/* Award seal */}
                    <div className="w-9 h-9 rounded-full bg-[#40514e]/8 border border-[#cbb26b]/25 flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-4 h-4 text-[#cbb26b]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                        />
                      </svg>
                    </div>
                    <span className="font-barlow-condensed text-[10px] tracking-[0.15em] uppercase text-[#576d69] bg-[#FAF7F2] px-2 py-0.5 rounded flex-shrink-0">
                      {item.type}
                    </span>
                  </div>
                  <p className="font-barlow text-sm font-semibold text-[#293533] mb-1 leading-snug">
                    {item.award}
                  </p>
                  <p className="font-barlow text-xs text-[#576d69]">
                    {item.org} · {item.year}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          MARKET OPPORTUNITY
      ═══════════════════════════════════════════════════════════ */}
      <section
        className="bg-[#40514e] py-20 lg:py-28 relative overflow-hidden"
        aria-labelledby="market-heading"
      >
        {/* Background accent */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 50%, #cbb26b 0%, transparent 60%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#cbb26b]" aria-hidden="true" />
              <p className="font-barlow-condensed text-xs tracking-[0.2em] uppercase text-[#cbb26b]">
                Market Opportunity
              </p>
            </div>
            <h2
              id="market-heading"
              className="font-alice text-3xl sm:text-4xl text-white mb-16 leading-tight"
            >
              A Massive, Underserved Market
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-0 lg:divide-x lg:divide-[#576d69]/30">
            {marketStats.map((item, index) => (
              <FadeIn key={item.stat} delay={index * 0.15}>
                <div className="lg:px-10 first:pl-0 last:pr-0 text-center md:text-left">
                  <div className="font-alice text-5xl sm:text-6xl text-[#cbb26b] mb-3 tabular-nums">
                    <CountUp end={item.stat} />
                  </div>
                  <p className="font-barlow text-sm sm:text-base text-[#d8c691]/65 leading-relaxed max-w-xs">
                    {item.label}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CTA BANNER
      ═══════════════════════════════════════════════════════════ */}
      <section
        className="bg-[#293533] py-20 lg:py-24 relative overflow-hidden"
        aria-label="Call to action"
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.06]"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at center, #cbb26b 0%, transparent 65%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <p className="font-barlow-condensed text-xs tracking-[0.2em] uppercase text-[#cbb26b] mb-5">
              Ready to modernize?
            </p>
            <h2 className="font-alice text-3xl sm:text-4xl lg:text-5xl text-white mb-4 leading-tight">
              Ready to modernize your
              <br className="hidden sm:block" /> mobilization process?
            </h2>
            <p className="font-barlow text-base text-[#d8c691]/60 mb-10 max-w-lg mx-auto">
              Schedule a 30-minute discovery call and see the TRACKED platform
              live.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 bg-[#cbb26b] hover:bg-[#be9e45] text-[#293533] font-barlow font-semibold text-base rounded transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb26b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#293533]"
            >
              Request a Demo
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

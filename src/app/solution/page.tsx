import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "What We're Building | Brāv Buddies",
  description:
    "An intelligence layer on top of existing communications. No new apps. No behavior change. Real-time TRACKED answers for emergency response commanders.",
};

const steps = [
  {
    number: "01",
    title: "Responders check in via text",
    description:
      "Using existing SMS or messaging channels — no app download required",
    icon: "💬",
  },
  {
    number: "02",
    title: "AI processes availability & qualifications",
    description:
      "Structured intelligence extracted from return messages; mapped to roles and assets in real time",
    icon: "⚡",
  },
  {
    number: "03",
    title: "Commander receives live deployment picture",
    description:
      "Instant answers to the three TRACKED questions — no calls, no spreadsheets",
    icon: "🎯",
  },
];

const differentiators = [
  {
    title: "Zero Behavior Change",
    description:
      "Responders use the channels they already use — SMS, messaging apps. No app downloads, no new logins.",
    icon: "✓",
  },
  {
    title: "Real-Time Intelligence",
    description:
      "AI transforms fragmented text responses into structured deployment data — availability, qualifications, and assets mapped in real time.",
    icon: "◉",
  },
  {
    title: "Built by Operators, for Operators",
    description:
      "Founded by an active National Guard Engineer Officer who has lived the coordination problem firsthand.",
    icon: "★",
  },
];

export default function SolutionPage() {
  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section
        className="relative bg-[#293533] pt-32 md:pt-36 pb-20 lg:pb-28"
        aria-labelledby="solution-hero-heading"
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 70% 30%, #cbb26b 0%, transparent 60%)",
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="font-barlow-condensed text-xs tracking-widest uppercase text-[#cbb26b] mb-5">
              The Solution
            </p>
            <h1
              id="solution-hero-heading"
              className="font-alice text-4xl sm:text-5xl lg:text-6xl text-white max-w-3xl leading-tight mb-6"
            >
              An Intelligence Layer on Top of Existing Communications
            </h1>
            <p className="font-barlow text-lg sm:text-xl text-[#d8c691]/80 font-light max-w-2xl leading-relaxed">
              No new apps. No behavior change. Real-time TRACKED answers.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─────────────────────────────────────── */}
      <section
        className="bg-[#FAF7F2] py-20 lg:py-28"
        aria-labelledby="how-it-works-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="font-barlow-condensed text-xs tracking-widest uppercase text-[#cbb26b] mb-4">
              How It Works
            </p>
            <h2
              id="how-it-works-heading"
              className="font-alice text-3xl sm:text-4xl lg:text-5xl text-[#293533] mb-16 max-w-2xl"
            >
              From Activation to Deployment Picture in Minutes
            </h2>
          </FadeIn>

          {/* Steps flow */}
          <div className="relative">
            {/* Connecting line (desktop) */}
            <div
              className="hidden lg:block absolute top-16 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-0.5 bg-gradient-to-r from-[#cbb26b]/30 via-[#cbb26b]/60 to-[#cbb26b]/30"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
              {steps.map((step, index) => (
                <FadeIn key={step.number} delay={index * 0.15}>
                  <div className="relative flex flex-col items-center lg:items-start text-center lg:text-left">
                    {/* Step circle */}
                    <div className="relative z-10 w-14 h-14 rounded-full bg-[#293533] border-2 border-[#cbb26b] flex items-center justify-center mb-6 flex-shrink-0">
                      <span className="font-barlow-condensed text-sm font-bold text-[#cbb26b]">
                        {step.number}
                      </span>
                    </div>

                    {/* Arrow between steps (mobile) */}
                    {index < steps.length - 1 && (
                      <div
                        className="lg:hidden mb-4 text-[#cbb26b]/40 text-2xl"
                        aria-hidden="true"
                      >
                        ↓
                      </div>
                    )}

                    <div className="text-3xl mb-4" aria-hidden="true">
                      {step.icon}
                    </div>
                    <h3 className="font-alice text-xl text-[#293533] mb-3">
                      {step.title}
                    </h3>
                    <p className="font-barlow text-sm text-[#576d69] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── KEY DIFFERENTIATORS ──────────────────────────────── */}
      <section
        className="bg-white py-20 lg:py-28"
        aria-labelledby="differentiators-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="font-barlow-condensed text-xs tracking-widest uppercase text-[#cbb26b] mb-4">
              Why Brāv Buddies
            </p>
            <h2
              id="differentiators-heading"
              className="font-alice text-3xl sm:text-4xl lg:text-5xl text-[#293533] mb-12 max-w-2xl"
            >
              What Makes Us Different
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {differentiators.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.12}>
                <div className="p-6 lg:p-8 border border-[#e8e2d9] rounded h-full">
                  <div className="w-10 h-10 rounded-full bg-[#cbb26b]/10 flex items-center justify-center mb-5">
                    <span className="font-barlow-condensed text-lg font-bold text-[#cbb26b]">
                      {item.icon}
                    </span>
                  </div>
                  <h3 className="font-alice text-xl text-[#293533] mb-3">
                    {item.title}
                  </h3>
                  <p className="font-barlow text-sm text-[#576d69] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ──────────────────────────────────────────────── */}
      <section
        className="bg-[#293533] py-16 lg:py-20"
        aria-label="Call to action"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <p className="font-barlow-condensed text-xs tracking-widest uppercase text-[#cbb26b] mb-4">
              Ready to See It Live?
            </p>
            <h2 className="font-alice text-2xl sm:text-3xl lg:text-4xl text-white mb-6">
              See it in action — Request a Demo
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-10 py-4 bg-[#cbb26b] hover:bg-[#be9e45] text-[#293533] font-barlow font-semibold text-base rounded transition-colors duration-200"
            >
              Request a Demo
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

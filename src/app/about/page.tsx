import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "About | Brāv Buddies",
  description:
    "Built by someone who's lived the problem. Josephine Tientcheu, Founder & CEO of Brāv Buddies, is an active Army National Guard Engineer Officer and doctoral candidate in Cybersecurity Analytics.",
};

export default function AboutPage() {
  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section
        className="relative bg-[#293533] pt-32 md:pt-36 pb-20 lg:pb-28"
        aria-labelledby="about-hero-heading"
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 70%, #cbb26b 0%, transparent 60%)",
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="font-barlow-condensed text-xs tracking-widest uppercase text-[#cbb26b] mb-5">
              About
            </p>
            <h1
              id="about-hero-heading"
              className="font-alice text-4xl sm:text-5xl lg:text-6xl text-white max-w-3xl leading-tight"
            >
              Built by Someone Who&apos;s Lived the Problem
            </h1>
          </FadeIn>
        </div>
      </section>

      {/* ─── FOUNDER SECTION ──────────────────────────────────── */}
      <section
        className="bg-[#FAF7F2] py-20 lg:py-28"
        aria-labelledby="founder-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Photo placeholder */}
            <FadeIn direction="right">
              <div className="relative">
                {/* Decorative frame */}
                <div
                  className="absolute -top-4 -left-4 w-full h-full border border-[#cbb26b]/30 rounded"
                  aria-hidden="true"
                />
                <div
                  className="relative bg-[#293533] rounded aspect-[3/4] flex flex-col items-center justify-center max-w-sm"
                  aria-label="Portrait placeholder for Josephine Tientcheu"
                >
                  <div className="w-24 h-24 rounded-full bg-[#40514e] border-2 border-[#cbb26b]/50 flex items-center justify-center mb-4">
                    <span
                      className="font-alice text-3xl text-[#cbb26b]"
                      aria-hidden="true"
                    >
                      JT
                    </span>
                  </div>
                  <p className="font-barlow-condensed text-xs tracking-widest uppercase text-[#576d69]">
                    Photo Coming Soon
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* Bio */}
            <FadeIn direction="left" delay={0.1}>
              <div>
                <h2
                  id="founder-heading"
                  className="font-alice text-3xl sm:text-4xl text-[#293533] mb-2"
                >
                  Josephine Tientcheu
                </h2>
                <p className="font-barlow-condensed text-sm tracking-wider uppercase text-[#cbb26b] mb-6">
                  Founder & CEO
                </p>

                <div className="space-y-4">
                  <p className="font-barlow text-base text-[#576d69] leading-relaxed">
                    Josephine Tientcheu is the Founder & CEO of Brāv Buddies,
                    Inc. She serves as an Engineer Officer in the Maryland Army
                    National Guard (244th EVCC) and is a doctoral candidate in
                    Cybersecurity Analytics at George Washington University,
                    with a Master&apos;s in Data Science from Johns Hopkins.
                  </p>
                  <p className="font-barlow text-base text-[#576d69] leading-relaxed">
                    Her direct operational experience with the coordination
                    challenges Brāv Buddies solves drives every product
                    decision.
                  </p>
                </div>

                {/* Credential badges */}
                <div className="mt-8 flex flex-wrap gap-3">
                  {[
                    "Maryland Army National Guard",
                    "GWU Doctoral Candidate",
                    "Johns Hopkins M.S. Data Science",
                  ].map((badge) => (
                    <span
                      key={badge}
                      className="font-barlow text-xs font-medium text-[#293533] bg-[#cbb26b]/15 border border-[#cbb26b]/30 px-3 py-1.5 rounded"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ─── MISSION BLOCK ────────────────────────────────────── */}
      <section
        className="bg-[#40514e] py-16 lg:py-20"
        aria-labelledby="mission-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <p className="font-barlow-condensed text-xs tracking-widest uppercase text-[#cbb26b] mb-6">
                Our Mission
              </p>
              <blockquote>
                <p className="font-alice text-xl sm:text-2xl lg:text-3xl text-white leading-relaxed">
                  &ldquo;Ensure every emergency response commander has instant,
                  AI-powered answers to who is available, who is qualified, and
                  what assets can deploy — without asking anyone to change how
                  they communicate.&rdquo;
                </p>
              </blockquote>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─── CTA ──────────────────────────────────────────────── */}
      <section
        className="bg-[#293533] py-16 lg:py-20"
        aria-label="Call to action"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="font-alice text-2xl sm:text-3xl text-white mb-4">
              Interested in partnering or piloting?
            </h2>
            <p className="font-barlow text-base text-[#d8c691]/70 mb-8">
              Let&apos;s talk.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-10 py-4 bg-[#cbb26b] hover:bg-[#be9e45] text-[#293533] font-barlow font-semibold text-base rounded transition-colors duration-200"
            >
              Get in Touch
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

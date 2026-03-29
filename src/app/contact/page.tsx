import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Request a Demo | Brāv Buddies",
  description:
    "Connect with the Brāv Buddies team to request a demo, explore a pilot, or discuss how TRACKED can serve your organization.",
};

export default function ContactPage() {
  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section
        className="relative bg-[#293533] pt-32 md:pt-36 pb-20"
        aria-labelledby="contact-hero-heading"
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 60% 40%, #cbb26b 0%, transparent 60%)",
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="font-barlow-condensed text-xs tracking-widest uppercase text-[#cbb26b] mb-5">
              Get in Touch
            </p>
            <h1
              id="contact-hero-heading"
              className="font-alice text-4xl sm:text-5xl lg:text-6xl text-white max-w-2xl leading-tight"
            >
              Request a Demo
            </h1>
          </FadeIn>
        </div>
      </section>

      {/* ─── FORM + SIDEBAR ───────────────────────────────────── */}
      <section
        className="bg-[#FAF7F2] py-20 lg:py-28"
        aria-labelledby="contact-form-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-2">
              <FadeIn>
                <h2
                  id="contact-form-heading"
                  className="font-alice text-2xl sm:text-3xl text-[#293533] mb-8"
                >
                  Let&apos;s Talk Mobilization
                </h2>
              </FadeIn>
              <ContactForm />
            </div>

            {/* Sidebar */}
            <FadeIn delay={0.2} direction="left">
              <aside
                className="lg:col-span-1 space-y-6"
                aria-label="Contact information"
              >
                <div className="bg-[#293533] rounded p-6 lg:p-8">
                  <p className="font-barlow-condensed text-xs tracking-widest uppercase text-[#cbb26b] mb-5">
                    Direct Contact
                  </p>
                  <address className="not-italic space-y-3">
                    <p className="font-barlow text-base font-semibold text-white">
                      Josephine B. Tientcheu
                    </p>
                    <p className="font-barlow-condensed text-xs tracking-wider uppercase text-[#576d69]">
                      Founder & CEO
                    </p>
                    <div className="pt-2 space-y-2">
                      <p className="font-barlow text-sm">
                        <a
                          href="tel:+12028191405"
                          className="text-[#d8c691]/80 hover:text-[#cbb26b] transition-colors duration-200"
                        >
                          202-819-1405
                        </a>
                      </p>
                      <p className="font-barlow text-sm text-[#d8c691]/50">
                        8 Market Place, Ste 346
                      </p>
                      <p className="font-barlow text-sm">
                        <a
                          href="mailto:josephine@bravbuddies.io"
                          className="text-[#cbb26b] hover:text-[#d8c691] transition-colors duration-200 break-all"
                        >
                          josephine@bravbuddies.io
                        </a>
                      </p>
                      <p className="font-barlow text-sm">
                        <a
                          href="https://bravbuddies.io"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#d8c691]/70 hover:text-[#cbb26b] transition-colors duration-200"
                        >
                          bravbuddies.io
                        </a>
                      </p>
                    </div>
                  </address>
                </div>

                <div className="bg-white border border-[#e8e2d9] rounded p-6">
                  <p className="font-barlow-condensed text-xs tracking-widest uppercase text-[#576d69] mb-3">
                    What to Expect
                  </p>
                  <ul className="space-y-2">
                    {[
                      "30-minute discovery call",
                      "Live demo of the TRACKED platform",
                      "Discussion of pilot program options",
                      "No pressure, no commitment",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="text-[#cbb26b] mt-0.5 flex-shrink-0"
                          aria-hidden="true"
                        >
                          ✓
                        </span>
                        <span className="font-barlow text-sm text-[#576d69]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}

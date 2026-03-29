import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer
      className="bg-[#293533] text-[#d8c691]/70"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {/* Brand column */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/images/White_logo_no_background.png"
                alt="Brāv Buddies"
                width={160}
                height={42}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="font-barlow-condensed text-xs tracking-widest uppercase text-[#cbb26b] mb-3">
              Critical Insights. Mission Readiness.
            </p>
            <p className="font-barlow text-sm text-[#d8c691]/60 leading-relaxed">
              AI-powered mobilization intelligence for emergency response
              commanders.
            </p>
          </div>

          {/* Nav column */}
          <nav aria-label="Footer navigation">
            <p className="font-barlow-condensed text-xs tracking-widest uppercase text-[#cbb26b] mb-4">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {[
                { href: "/", label: "Home" },
                { href: "/solution", label: "What We're Building" },
                { href: "/about", label: "About" },
                { href: "/contact", label: "Request a Demo" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-barlow text-sm hover:text-[#cbb26b] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact column */}
          <div>
            <p className="font-barlow-condensed text-xs tracking-widest uppercase text-[#cbb26b] mb-4">
              Contact
            </p>
            <address className="not-italic space-y-2">
              <p className="font-barlow text-sm font-medium text-[#d8c691]/90">
                Josephine B. Tientcheu — Founder & CEO
              </p>
              <p className="font-barlow text-sm">
                <a
                  href="tel:+12028191405"
                  className="hover:text-[#cbb26b] transition-colors duration-200"
                >
                  202-819-1405
                </a>
              </p>
              <p className="font-barlow text-sm text-[#d8c691]/60">
                8 Market Place, Ste 346
              </p>
              <p className="font-barlow text-sm">
                <a
                  href="mailto:josephine@bravbuddies.io"
                  className="hover:text-[#cbb26b] transition-colors duration-200"
                >
                  josephine@bravbuddies.io
                </a>
              </p>
              <p className="font-barlow text-sm">
                <a
                  href="https://bravbuddies.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#cbb26b] transition-colors duration-200"
                >
                  bravbuddies.io
                </a>
              </p>
            </address>
            <div className="mt-5 flex gap-3">
              <span className="font-barlow-condensed text-xs tracking-wider text-[#576d69] uppercase">
                #TRACKED
              </span>
              <span className="font-barlow-condensed text-xs tracking-wider text-[#576d69] uppercase">
                #MobilizeSmarter
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-[#40514e]/50 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-barlow text-xs text-[#d8c691]/40">
            © 2026 Brāv Buddies, Inc. All rights reserved.
          </p>
          <p className="font-barlow-condensed text-xs tracking-widest uppercase text-[#576d69]">
            Critical Insights. Mission Readiness.
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useState, FormEvent } from "react";
import FadeIn from "./FadeIn";

interface FormData {
  name: string;
  email: string;
  organization: string;
  role: string;
  message: string;
}

const initialFormData: FormData = {
  name: "",
  email: "",
  organization: "",
  role: "",
  message: "",
};

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    // Build mailto link as fallback; in production replace with Formspree endpoint
    const subject = encodeURIComponent(
      `Demo Request from ${formData.name} — ${formData.organization}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nOrganization: ${formData.organization}\nRole: ${formData.role}\n\nMessage:\n${formData.message}`
    );

    // Attempt Formspree submission if endpoint is configured
    const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

    if (FORMSPREE_ENDPOINT) {
      try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(formData),
        });
        if (response.ok) {
          setStatus("success");
          setFormData(initialFormData);
          return;
        }
        setStatus("error");
      } catch {
        setStatus("error");
      }
    } else {
      // Fallback: open mailto
      window.location.href = `mailto:buddyteam@bravbuddies.io?subject=${subject}&body=${body}`;
      setStatus("success");
      setFormData(initialFormData);
    }
  };

  const inputClasses =
    "w-full px-4 py-3 font-barlow text-sm bg-white border border-[#e8e2d9] rounded text-[#293533] placeholder-[#576d69]/50 focus:outline-none focus:ring-2 focus:ring-[#cbb26b] focus:border-transparent transition-all duration-200";

  const labelClasses =
    "block font-barlow-condensed text-xs tracking-wider uppercase text-[#576d69] mb-1.5";

  return (
    <FadeIn delay={0.1}>
      {status === "success" ? (
        <div className="bg-[#40514e]/10 border border-[#cbb26b]/30 rounded p-8 text-center">
          <div className="text-4xl mb-4" aria-hidden="true">✓</div>
          <h3 className="font-alice text-2xl text-[#293533] mb-3">
            Message Sent
          </h3>
          <p className="font-barlow text-base text-[#576d69]">
            Thank you for reaching out. We&apos;ll be in touch shortly to
            schedule your demo.
          </p>
          <button
            onClick={() => setStatus("idle")}
            className="mt-6 font-barlow text-sm text-[#cbb26b] hover:text-[#be9e45] underline transition-colors duration-200"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
          noValidate
          aria-label="Demo request form"
        >
          {/* Name + Email row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <label htmlFor="name" className={labelClasses}>
                Name <span className="text-[#cbb26b]" aria-label="required">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Full name"
                className={inputClasses}
                autoComplete="name"
              />
            </div>
            <div>
              <label htmlFor="email" className={labelClasses}>
                Email <span className="text-[#cbb26b]" aria-label="required">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@organization.gov"
                className={inputClasses}
                autoComplete="email"
              />
            </div>
          </div>

          {/* Organization + Role row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <label htmlFor="organization" className={labelClasses}>
                Organization / Unit
              </label>
              <input
                type="text"
                id="organization"
                name="organization"
                value={formData.organization}
                onChange={handleChange}
                placeholder="e.g. 244th EVCC, FEMA Region 3"
                className={inputClasses}
                autoComplete="organization"
              />
            </div>
            <div>
              <label htmlFor="role" className={labelClasses}>
                Role / Title
              </label>
              <input
                type="text"
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="e.g. Battalion Commander, EM Director"
                className={inputClasses}
                autoComplete="organization-title"
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className={labelClasses}>
              Message / What are you interested in?
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your organization and what you're looking to solve..."
              className={`${inputClasses} resize-none`}
            />
          </div>

          {/* Error state */}
          {status === "error" && (
            <p
              className="font-barlow text-sm text-red-600"
              role="alert"
            >
              Something went wrong. Please try again or email us directly at{" "}
              <a
                href="mailto:buddyteam@bravbuddies.io"
                className="underline"
              >
                buddyteam@bravbuddies.io
              </a>
              .
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-4 bg-[#cbb26b] hover:bg-[#be9e45] disabled:opacity-60 disabled:cursor-not-allowed text-[#293533] font-barlow font-semibold text-base rounded transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb26b] focus-visible:ring-offset-2"
          >
            {status === "sending" ? "Sending..." : "Let's Talk Mobilization"}
          </button>
        </form>
      )}
    </FadeIn>
  );
}

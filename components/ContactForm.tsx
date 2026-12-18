"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

type InquiryMode = "partner" | "student";

const COURSE_CATEGORIES = [
  "Coding & Software",
  "AI & Data Science",
  "Trading & Finance",
  "Business & Marketing",
  "Design & Creative",
  "Exam Prep & Academics",
  "Career & Professional Certifications",
  "Other",
];

const STUDENT_TOPICS = [
  "Discount Link Not Working",
  "Coupon Code Help",
  "Request a Course Discount",
  "Purchase & Redirect Question",
  "General Support",
];

const DISCOUNT_TYPES = [
  "Exclusive Promotional Link",
  "Unique Coupon Code",
  "Both Promo Link & Coupon Code",
  "Bundle / Student Group Offer",
];

const REGIONS = [
  "India",
  "United States",
  "United Kingdom",
  "United Arab Emirates",
  "Singapore",
  "Canada",
  "European Union",
  "Australia",
  "Global / Online",
  "Other",
];

const inputClass =
  "w-full border-0 border-b border-[#444444]/40 bg-transparent py-2.5 font-sans text-[16px] font-light text-[#1D1D1B] placeholder-[#444444]/45 outline-none transition-colors focus:border-[#E87B35]";

const labelClass =
  "font-sans text-[13px] font-medium uppercase tracking-[0.04em] text-[#444444]";

export function ContactForm() {
  const [mode, setMode] = useState<InquiryMode>("partner");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");

  const isPartner = mode === "partner";

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!agreed) {
      setError("Please confirm that you have read and agree to the Privacy Policy.");
      return;
    }

    const form = e.currentTarget;
    const getVal = (id: string) =>
      (
        form.elements.namedItem(id) as
          | HTMLInputElement
          | HTMLSelectElement
          | HTMLTextAreaElement
          | null
      )?.value ?? "";

    const fileInput = form.elements.namedItem(
      "offer-attachment"
    ) as HTMLInputElement | null;
    const attachmentFile = fileInput?.files?.[0] ?? null;

    if (attachmentFile && attachmentFile.size > 10 * 1024 * 1024) {
      setError("Attached file must be 10 MB or smaller.");
      return;
    }

    const payload = new FormData();
    payload.append(
      "inquiryType",
      isPartner ? "Course Provider / Partner" : "Student / Deal Support"
    );
    payload.append("fullName", getVal("contact-name"));
    payload.append("email", getVal("contact-email"));
    payload.append("organization", getVal("contact-org"));
    payload.append("courseCategory", getVal("contact-category"));
    payload.append("location", getVal("contact-region"));
    payload.append("websiteUrl", getVal("contact-website"));
    payload.append("message", getVal("contact-message"));
    payload.append("agreedToPrivacy", String(agreed));

    if (isPartner) {
      payload.append("discountType", getVal("discount-type"));
      payload.append("originalPrice", getVal("original-price"));
      payload.append("discountedPrice", getVal("discounted-price"));
      payload.append("promoLink", getVal("promo-link"));
      if (attachmentFile) {
        payload.append("attachment", attachmentFile);
      }
    }

    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: payload,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Unable to send your message right now.");
        return;
      }
      form.reset();
      setAgreed(false);
      setSubmitted(true);
    } catch {
      setError("Unable to send your message right now.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="mt-10 max-w-[920px] rounded-[20px] border border-[#CFC8B8] bg-[#CBD5DF]/40 p-8 md:p-12">
        <h3 className="font-display text-[28px] font-medium text-[#1D1D1B]">
          Message received
        </h3>
        <p className="mt-3 max-w-[640px] font-sans text-[18px] font-light leading-[1.6] text-[#444444]">
          {isPartner
            ? "Thank you for reaching out to partner with Lakshfunded. Our partnerships team will review your course details and exclusive discount offer and get back to you shortly."
            : "Thank you for contacting Lakshfunded. Our team has received your inquiry and will reply to your email shortly."}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 cursor-pointer rounded-full bg-[#444444] px-7 py-3 font-metropolis text-[13px] uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#E87B35]"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div className="mt-10 max-w-[920px]">
      {/* Inquiry type selector */}
      <div
        role="tablist"
        aria-label="Inquiry type"
        className="mb-9 flex flex-wrap gap-3"
      >
        <button
          type="button"
          role="tab"
          aria-selected={isPartner}
          onClick={() => {
            setMode("partner");
            setError("");
          }}
          className={`cursor-pointer rounded-full border px-5 py-2.5 font-sans text-[14px] font-medium transition-colors ${
            isPartner
              ? "border-[#1D1D1B] bg-[#1D1D1B] text-[#FCF8EE]"
              : "border-[#444444]/40 bg-transparent text-[#444444] hover:border-[#E87B35] hover:text-[#E87B35]"
          }`}
        >
          Course Provider / Partner With Us
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={!isPartner}
          onClick={() => {
            setMode("student");
            setError("");
          }}
          className={`cursor-pointer rounded-full border px-5 py-2.5 font-sans text-[14px] font-medium transition-colors ${
            !isPartner
              ? "border-[#1D1D1B] bg-[#1D1D1B] text-[#FCF8EE]"
              : "border-[#444444]/40 bg-transparent text-[#444444] hover:border-[#E87B35] hover:text-[#E87B35]"
          }`}
        >
          Student / Deal Support
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-x-10 gap-y-7 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-name" className={labelClass}>
              Your Name *
            </label>
            <input
              id="contact-name"
              type="text"
              required
              placeholder={isPartner ? "e.g. Priya Sharma" : "Your full name"}
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-email" className={labelClass}>
              {isPartner ? "Work Email *" : "Email Address *"}
            </label>
            <input
              id="contact-email"
              type="email"
              required
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-org" className={labelClass}>
              {isPartner
                ? "Educational Company / Platform Name *"
                : "Course or Provider Name *"}
            </label>
            <input
              id="contact-org"
              type="text"
              required
              placeholder={
                isPartner
                  ? "e.g. Acme Academy"
                  : "Which course or company are you asking about?"
              }
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-category" className={labelClass}>
              {isPartner ? "Course Category" : "Help Topic"}
            </label>
            <select id="contact-category" className={inputClass}>
              {(isPartner ? COURSE_CATEGORIES : STUDENT_TOPICS).map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {isPartner && (
            <>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="discount-type" className={labelClass}>
                  Discount / Offer Type
                </label>
                <select id="discount-type" className={inputClass}>
                  {DISCOUNT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="promo-link" className={labelClass}>
                  Exclusive Promo / Affiliate Link
                </label>
                <input
                  id="promo-link"
                  type="url"
                  placeholder="https://yourplatform.com/offer/laksh"
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="original-price" className={labelClass}>
                  Original Course Price
                </label>
                <input
                  id="original-price"
                  type="text"
                  placeholder="e.g. $199 or ₹4,999"
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="discounted-price" className={labelClass}>
                  Exclusive Discounted Price / % Off
                </label>
                <input
                  id="discounted-price"
                  type="text"
                  placeholder="e.g. $99 (50% OFF)"
                  className={inputClass}
                />
              </div>
            </>
          )}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-website" className={labelClass}>
              {isPartner ? "Company / Course Website" : "Course Page URL (Optional)"}
            </label>
            <input
              id="contact-website"
              type="url"
              placeholder="https://..."
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-region" className={labelClass}>
              Country / Region
            </label>
            <select id="contact-region" className={inputClass}>
              {REGIONS.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </div>

          {isPartner && (
            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label htmlFor="offer-attachment" className={labelClass}>
                Course Brochure / Discount Sheet (Optional, max 10 MB)
              </label>
              <input
                id="offer-attachment"
                type="file"
                className="w-full py-2 font-sans text-[14px] text-[#444444] file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-[#444444] file:px-4 file:py-1.5 file:font-sans file:text-[13px] file:text-white hover:file:bg-[#E87B35]"
              />
            </div>
          )}

          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label htmlFor="contact-message" className={labelClass}>
              {isPartner
                ? "Course Details & Partnership Proposal *"
                : "How Can We Help? *"}
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              placeholder={
                isPartner
                  ? "Tell us about your courses, the exclusive student discount or promotional link you can offer, and any validity details..."
                  : "Share the course name, discount issue, or question you have about a promotional link..."
              }
              className={`${inputClass} resize-y`}
            />
          </div>
        </div>

        <div className="mt-8 flex items-center gap-2.5">
          <input
            id="contact-privacy"
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="h-4 w-4 cursor-pointer accent-[#E87B35]"
            required
          />
          <label
            htmlFor="contact-privacy"
            className="cursor-pointer font-sans text-[15px] font-light text-[#444444]"
          >
            I have read and agree to the{" "}
            <Link
              href="/data-protection-privacy-statement"
              className="underline hover:text-[#E87B35]"
            >
              Privacy Policy
            </Link>
            .
          </label>
        </div>

        {error && (
          <p className="mt-3 font-sans text-[14px] text-[#EA3636]">{error}</p>
        )}

        <div className="mt-8">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex cursor-pointer items-center gap-4 rounded-full border border-[#121212] bg-transparent px-8 py-4 font-display text-[16px] font-medium uppercase tracking-[0.06em] text-[#121212] transition-colors hover:border-[#E87B35] hover:bg-[#E87B35] hover:text-white disabled:opacity-50"
          >
            <span>
              {submitting
                ? "Sending..."
                : isPartner
                  ? "Submit Partnership Offer"
                  : "Send Message"}
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="21"
              viewBox="0 0 32 31"
              fill="none"
            >
              <path
                d="M30.393 0.0839844H32V1.59058L32 22.6829V24.1894H28.7859V22.6829V5.22523L3.4049 29.02L2.26993 30.084L0 27.9559L1.13497 26.8919L26.516 3.09717H7.89454L6.28751 3.09717V0.0839844L7.89454 0.0839844H30.393Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}

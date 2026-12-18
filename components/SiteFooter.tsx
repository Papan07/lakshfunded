"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Please specify a valid e-mail");
      return;
    }
    if (!agreed) {
      setError("Please agree to the Privacy Policy.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, agreedToPrivacy: agreed }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Unable to subscribe right now.");
        return;
      }
      setSubmitted(true);
      setEmail("");
      setAgreed(false);
    } catch {
      setError("Unable to subscribe right now.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="mt-[60px] mb-[30px] w-full px-[4%] lg:mt-[100px] lg:mb-[60px] lg:px-[6%]">
      <div className="flex w-full flex-col gap-[40px] rounded-[20px] bg-[#444444] px-[24px] py-[40px] lg:px-[80px] lg:py-[70px]">
        <div className="flex w-full flex-col gap-[40px] md:flex-row md:gap-[60px]">
          {/* Left Column */}
          <div className="md:w-[40%]">
            <div className="bf-l">
              <div className="font-display text-[22px] font-medium uppercase leading-[1.35] tracking-[0.2em] text-white">
                Laksh
                <br />
                Funded
              </div>
              <div className="mt-[28px] font-sans text-[14px] leading-[1.55] text-white">
                Exclusive Course Discounts Platform
                <br />
                Direct Educational Partnerships
                <br />
                contact@lakshfunded.com
                <br />
                Lakshfunded &copy; 2026
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-[24px] md:w-[60%]">
            <p className="m-0 font-display text-[24px] font-medium leading-[1.3] text-white">
              Making quality online education more affordable through exclusive course discounts.
            </p>

            <p className="m-0 font-display text-[18px] font-normal text-white">
              Sign up for new course discount alerts
            </p>

            <form onSubmit={handleSubmit} className="relative w-full" noValidate>
              <div className="relative flex items-center">
                <label htmlFor="footer-email" className="sr-only">
                  Email
                </label>
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  required
                  className="w-full border-0 border-b border-white/60 bg-transparent py-2.5 pr-12 font-sans text-[17px] font-extralight text-white placeholder-white/75 outline-none transition-colors focus:border-white"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  aria-label="Submit email"
                  className="absolute right-0 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-white transition-transform hover:translate-x-0.5 disabled:opacity-50"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="26"
                    height="20"
                    viewBox="0 0 26 20"
                    fill="none"
                    className="h-auto w-[28px]"
                  >
                    <path
                      d="M25.4262 10.5886L26 10L25.4262 9.41147L18.1137 1.91147L17.5398 1.32293L16.3871 2.50001L16.9609 3.08855L22.8871 9.16668H0.8125H0V10.8333H0.8125H22.8871L16.966 16.9115L16.3871 17.5L17.5398 18.6771L18.1137 18.0886L25.4262 10.5886Z"
                      fill="#FFFFFF"
                    />
                  </svg>
                </button>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <input
                  id="footer-privacy"
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="relative bottom-[-1px] h-3.5 w-3.5 cursor-pointer accent-[#ccd5df]"
                />
                <label
                  htmlFor="footer-privacy"
                  className="cursor-pointer font-sans text-[14px] font-extralight text-white"
                >
                  I have read and agree to the Privacy Policy.
                </label>
              </div>

              {error && (
                <p className="mt-2 font-sans text-[13px] text-[#EA7F36]">{error}</p>
              )}
              {submitted && (
                <p className="mt-2 font-sans text-[13px] text-[#CBD5DF]">
                  Thank you for subscribing to our email list.
                </p>
              )}
            </form>

            <div className="flex flex-wrap gap-x-[24px] gap-y-[12px]">
              <Link
                href="/data-protection-privacy-statement"
                className="font-sans text-[14px] text-[#fdf9ef] underline transition-colors hover:text-[#EA7F36]"
              >
                Data Protection Privacy Statement
              </Link>
              <Link
                href="/anti-bribery-and-corruption-policy"
                className="font-sans text-[14px] text-[#fdf9ef] underline transition-colors hover:text-[#EA7F36]"
              >
                Anti-Bribery and Corruption Policy
              </Link>
              <Link
                href="/website-terms-conditions-of-use"
                className="font-sans text-[14px] text-[#fdf9ef] underline transition-colors hover:text-[#EA7F36]"
              >
                Website Terms &amp; Conditions of Use
              </Link>
            </div>
          </div>
        </div>

        {/* Platform Transparency Notice */}
        <div className="mt-[10px] font-sans text-[9px] font-extralight leading-[15px] text-white sm:text-[11px] sm:leading-[18px]">
          <p>
            How Lakshfunded works: We act as a bridge between educational companies and students,
            collaborating directly with course providers to list courses with transparent original
            prices, discounted prices, and exclusive promotional offers.
          </p>
          <p className="mt-2">
            When you choose a course and click purchase on Lakshfunded, you are redirected to the
            partner company&apos;s official website via our exclusive promotional link, where the
            special discounted price is applied directly at checkout.
          </p>
        </div>
      </div>
    </footer>
  );
}

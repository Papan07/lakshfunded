"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "./BrandLogo";

const PEOPLE_SUBLINKS = [
  { label: "Team", href: "/people" },
  { label: "Partners", href: "/venturepartners" },
  { label: "Educators", href: "/advisors" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [peopleOpenPath, setPeopleOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobilePeopleOpen, setMobilePeopleOpen] = useState(false);
  const lastScrollTopRef = useRef(0);
  const dropdownRef = useRef<HTMLLIElement>(null);

  const peopleOpen = peopleOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;
  const setPeopleOpen = (open: boolean | ((prev: boolean) => boolean)) => {
    setPeopleOpenPath((prevPath) => {
      const next = typeof open === "function" ? open(prevPath === pathname) : open;
      return next ? pathname : null;
    });
  };
  const setMobileOpen = (open: boolean) => {
    setMobileOpenPath(open ? pathname : null);
  };

  useEffect(() => {
    const onScroll = () => {
      const st = window.pageYOffset || document.documentElement.scrollTop;
      setIsScrolled(st > 20);
      if (st > lastScrollTopRef.current && st > 80) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
      lastScrollTopRef.current = st <= 0 ? 0 : st;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setPeopleOpenPath(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isPeopleActive =
    pathname === "/people" ||
    pathname === "/venturepartners" ||
    pathname === "/advisors";

  const navLinkClass = (active: boolean) =>
    `font-metropolis text-[16.5px] min-[1367px]:text-[17.4px] min-[1900px]:text-[0.92vw] font-medium uppercase tracking-[0.2px] leading-none transition-colors duration-200 ${
      active ? "text-[#1D1D1B]" : "text-[#444444] hover:text-[#1D1D1B]"
    }`;

  return (
    <>
      <header
        id="navbar"
        className={`boost-navbar ${isScrolled ? "is-scrolled" : ""}`}
        style={{ top: isHidden && !mobileOpen ? "-95px" : "0px" }}
      >
        <div className="flex min-h-[60px] w-full items-center justify-between px-[20px] py-0 min-[481px]:min-h-[65px] min-[481px]:px-[5%] min-[481px]:py-[1%] min-[801px]:px-[35px] min-[801px]:py-[10px] min-[1025px]:px-[40px] min-[1201px]:px-[45px] min-[1367px]:px-[7%] min-[1367px]:py-[1%] min-[1900px]:px-[60px] min-[1900px]:py-[10px]">
          <Link href="/" className="shrink-0" aria-label="Lakshfunded Home">
            <BrandLogo className="nav-logo-img h-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-[27px] min-[1025px]:gap-[30px] min-[1367px]:gap-[38px] lg:flex">
            <nav aria-label="Main navigation">
              <ul className="flex items-center gap-[27px] min-[1025px]:gap-[30px] min-[1201px]:gap-[36px] min-[1367px]:gap-[39px]">
                <li>
                  <Link href="/" className={navLinkClass(pathname === "/")}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className={navLinkClass(pathname === "/about")}>
                    About Us
                  </Link>
                </li>
                <li
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setPeopleOpen(true)}
                  onMouseLeave={() => setPeopleOpen(false)}
                >
                  <Link
                    href="/people"
                    onClick={() => setPeopleOpen((prev) => !prev)}
                    className={navLinkClass(isPeopleActive)}
                  >
                    People
                  </Link>

                  {peopleOpen && (
                    <div className="absolute left-0 top-full pt-[18px]">
                      <ul className="min-w-[230px] overflow-hidden rounded-[20px] bg-[#444444] shadow-lg">
                        {PEOPLE_SUBLINKS.map((sub, idx) => (
                          <li key={sub.href}>
                            <Link
                              href={sub.href}
                              className={`block whitespace-nowrap px-[19px] py-[10px] pl-[14px] font-metropolis text-[17.4px] font-normal uppercase tracking-[0.2px] transition-colors ${
                                idx === 0 ? "pt-[18px]" : ""
                              } ${
                                idx === PEOPLE_SUBLINKS.length - 1 ? "pb-[18px]" : ""
                              } ${
                                pathname === sub.href
                                  ? "text-[#EA7F36]"
                                  : "text-white hover:text-[#EA7F36]"
                              }`}
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
                <li>
                  <Link href="/portfolio" className={navLinkClass(pathname === "/portfolio")}>
                    Courses
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className={navLinkClass(pathname.startsWith("/blog"))}
                  >
                    Blog
                  </Link>
                </li>
              </ul>
            </nav>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[#444444] px-[34px] pb-[20px] pt-[23px] font-metropolis text-[16.5px] font-normal uppercase leading-[1px] tracking-[0.2px] text-white transition-colors duration-200 hover:bg-[#EA7F36] min-[1367px]:text-[17.4px] min-[1900px]:text-[0.92vw]"
            >
              Contact us
            </Link>
          </div>

          {/* Mobile / Tablet CTA + Hamburger */}
          <div className="flex items-center gap-[11px] min-[481px]:gap-[13px] lg:hidden">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[#444444] px-[15px] pb-[16px] pt-[18px] font-metropolis text-[12px] font-normal uppercase leading-[1px] tracking-[0.2px] text-white transition-colors duration-200 hover:bg-[#EA7F36] min-[481px]:px-[24px] min-[481px]:pb-[18px] min-[481px]:pt-[20px] min-[481px]:text-[15px]"
            >
              Contact us
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 items-center justify-center text-[#444444]"
              aria-label="Open navigation menu"
            >
              <svg width="24" height="18" viewBox="0 0 26 18" fill="none">
                <path
                  d="M1 1.5H25M1 9H25M1 16.5H25"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[1000] flex justify-end bg-black/40 backdrop-blur-[2px] lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-[380px] flex-col justify-between bg-[#FCF8EE] p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <Link href="/" onClick={() => setMobileOpen(false)}>
                <BrandLogo className="h-auto w-[120px]" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-10 items-center justify-center text-[#1D1D1B]"
                aria-label="Close navigation menu"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M2 2L18 18M18 2L2 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <nav className="flex flex-col items-center gap-6 text-center">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="font-metropolis text-[22px] font-medium uppercase tracking-[0.4px] text-[#1D1D1B] hover:text-[#EA7F36]"
              >
                Home
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="font-metropolis text-[22px] font-medium uppercase tracking-[0.4px] text-[#1D1D1B] hover:text-[#EA7F36]"
              >
                About Us
              </Link>
              <div className="flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobilePeopleOpen((p) => !p)}
                  className="inline-flex items-center gap-2 font-metropolis text-[22px] font-medium uppercase tracking-[0.4px] text-[#1D1D1B] hover:text-[#EA7F36]"
                >
                  <span>People</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 448 512"
                    className={`h-[14px] w-[14px] fill-current transition-transform ${
                      mobilePeopleOpen ? "rotate-180" : ""
                    }`}
                  >
                    <path d="M224 416c-8.188 0-16.38-3.125-22.62-9.375l-192-192c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0L224 338.8l169.4-169.4c12.5-12.5 32.75-12.5 45.25 0s12.5 32.75 0 45.25l-192 192C240.4 412.9 232.2 416 224 416z" />
                  </svg>
                </button>
                {mobilePeopleOpen && (
                  <div className="flex flex-col items-center gap-2.5">
                    {PEOPLE_SUBLINKS.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className="font-metropolis text-[16px] font-normal uppercase text-[#444444] hover:text-[#EA7F36]"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <Link
                href="/portfolio"
                onClick={() => setMobileOpen(false)}
                className="font-metropolis text-[22px] font-medium uppercase tracking-[0.4px] text-[#1D1D1B] hover:text-[#EA7F36]"
              >
                Courses
              </Link>
              <Link
                href="/blog"
                onClick={() => setMobileOpen(false)}
                className="font-metropolis text-[22px] font-medium uppercase tracking-[0.4px] text-[#1D1D1B] hover:text-[#EA7F36]"
              >
                Blog
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#444444] px-8 py-4 font-metropolis text-[16px] uppercase tracking-[0.3px] text-white hover:bg-[#EA7F36]"
              >
                Contact us
              </Link>
            </nav>

            <div className="text-center font-sans text-[12px] text-[#444444]">
              Exclusive Course Discounts · Lakshfunded
            </div>
          </div>
        </div>
      )}
    </>
  );
}

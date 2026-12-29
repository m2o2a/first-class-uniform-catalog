"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useLang } from "@/lib/lang-context";
import { useCart } from "@/lib/cart-context";

export default function Header() {
  const { t, lang, toggle } = useLang();
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { count } = useCart();
  const moreRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!moreOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMoreOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [moreOpen]);

  const primaryLinks = [
    { href: "/", label: t.nav.home },
    { href: "/sections", label: t.nav.sections },
    { href: "/all-products", label: t.nav.allProducts },
    { href: "/quote", label: t.nav.quote },
    { href: "/contact", label: t.nav.contact }
  ];

  const secondaryLinks = [
    { href: "/design", label: lang === "ar" ? "صمم بنفسك" : "Design yours" },
    { href: "/guide", label: lang === "ar" ? "دليل الشراء" : "Buying guide" },
    { href: "/news", label: lang === "ar" ? "أخبارنا" : "News" },
    { href: "/projects", label: t.nav.projects },
    { href: "/clients", label: t.nav.clients }
  ];

  const links = [
    primaryLinks[0],
    primaryLinks[1],
    primaryLinks[2],
    primaryLinks[3],
    ...secondaryLinks,
    primaryLinks[4]
  ];

  const secondaryActive = secondaryLinks.some((l) => pathname === l.href);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 bg-ink ${
        scrolled || open ? "border-white/10 shadow-lg shadow-black/20" : "border-transparent"
      }`}
    >
      <motion.div
        className="absolute bottom-0 start-0 h-[2px] bg-gradient-to-r from-signal via-gold to-royal origin-left"
        style={{ scaleX: progress, width: "100%" }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2 shrink-0 group">
          <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-md transition-transform duration-300 group-hover:rotate-[8deg]">
            <Image src="/logo/logo-mark.png" alt="First Class For Uniform" width={30} height={30} priority />
          </span>
          <span className="text-white font-display font-bold tracking-wide text-sm sm:text-base whitespace-nowrap">
            FIRST CLASS
          </span>
        </Link>

        {/* 900px - 1535px: compact single-line primary links + More menu */}
        <nav aria-label="Main navigation" className="hidden min-[900px]:flex 2xl:hidden items-center gap-4 lg:gap-6 min-w-0">
          {primaryLinks.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`relative text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 ${
                  active ? "text-white" : "text-mist hover:text-white"
                }`}
              >
                {l.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 start-0 end-0 h-[2px] bg-signal rounded-full"
                  />
                )}
              </Link>
            );
          })}

          <div ref={moreRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className={`relative inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap py-1 transition-colors ${
                secondaryActive || moreOpen ? "text-white" : "text-mist hover:text-white"
              }`}
            >
              <span>{lang === "ar" ? "المزيد" : "More"}</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                className={`transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`}
              >
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {secondaryActive && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-1 start-0 end-0 h-[2px] bg-signal rounded-full"
                />
              )}
            </button>

            {moreOpen && (
              <div
                role="menu"
                className="absolute top-full end-0 mt-3 w-52 rounded-2xl border border-white/15 bg-ink shadow-2xl shadow-black/50 p-2 flex flex-col gap-1 z-50"
              >
                {secondaryLinks.map((l) => {
                  const active = pathname === l.href;
                  return (
                    <Link
                      key={l.href}
                      href={l.href}
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                      className={`rounded-xl px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                        active
                          ? "bg-white/10 text-white"
                          : "text-mist hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {l.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* >= 1536px (2xl): all links fit comfortably on one line */}
        <nav aria-label="Main navigation" className="hidden 2xl:flex items-center gap-5">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`relative text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 ${
                  active ? "text-white" : "text-mist hover:text-white"
                }`}
              >
                {l.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline-wide"
                    className="absolute -bottom-1 start-0 end-0 h-[2px] bg-signal rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <Link href="/account" aria-label="Account" className="text-white/80 hover:text-white p-1.5">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
              <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </Link>
          <Link href="/cart" aria-label="Cart" className="relative text-white/80 hover:text-white p-1.5">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="10" cy="20" r="1.4" fill="currentColor" />
              <circle cx="17" cy="20" r="1.4" fill="currentColor" />
            </svg>
            {count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0.4 }}
                animate={{ scale: 1 }}
                className="absolute -top-0.5 -end-1 min-w-[18px] h-[18px] rounded-full bg-signal text-white text-[10px] font-bold flex items-center justify-center px-1"
              >
                {count}
              </motion.span>
            )}
          </Link>
          <button
            onClick={toggle}
            aria-label="Toggle language"
            className="text-xs font-bold text-white border border-white/25 rounded-full px-3 py-1.5 whitespace-nowrap hover:bg-white hover:text-ink transition-colors"
          >
            {lang === "ar" ? "EN" : "عربي"}
          </button>
          <button
            className="min-[900px]:hidden text-white p-1.5"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="min-[900px]:hidden border-t border-white/10 bg-ink px-5 py-4 flex flex-col gap-1 max-h-[calc(100dvh-4rem)] overflow-y-auto"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                pathname === l.href ? "bg-white/10 text-white" : "text-mist hover:bg-white/5 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </motion.div>
      )}
    </header>
  );
}

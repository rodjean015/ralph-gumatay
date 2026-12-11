"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const NAV_LINKS = [
  { id: "about", label: "About", num: "01" },
  { id: "services", label: "Services", num: "02" },
  { id: "work", label: "Work", num: "03" },
  { id: "tools", label: "Tools", num: "04" },
  { id: "contact", label: "Contact", num: "05" },
] as const;

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ralph-raymond-gumatay/" },
  { label: "Upwork", href: "https://www.upwork.com/freelancers/~01a2498b222e458614" },
  { label: "Facebook", href: "https://www.facebook.com/ralphraymond.gumatay" },
  { label: "Instagram", href: "https://www.instagram.com/ralph_gumatay/" },
];

const CALENDLY = "https://calendly.com/ralphraymondgumatay/discovery-call";

export default function Navbar() {
  const root = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const showAnim = useRef<gsap.core.Tween | null>(null);
  const openRef = useRef(false);

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // ── Intro reveal ───────────────────────────────────────────
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power4.out" }, delay: 0.15 })
          .from(".nav-shell", { yPercent: -160, opacity: 0, duration: 1.1 })
          .from(".nav-logo-line > span", { yPercent: 110, duration: 0.8, stagger: 0.08 }, "-=0.6")
          .fromTo(
            ".nav-mark",
            { scale: 0, rotate: -90 },
            { scale: 1, rotate: 0, duration: 0.8, ease: "back.out(1.8)" },
            "<",
          )
          .from(".nav-link", { y: 14, opacity: 0, duration: 0.6, stagger: 0.06 }, "-=0.55")
          .from(".nav-cta", { scale: 0.85, opacity: 0, duration: 0.6, ease: "back.out(2)" }, "-=0.45")
          .from(".nav-burger", { opacity: 0, duration: 0.4 }, "<");
      });

      // ── Scroll progress bar ────────────────────────────────────
      gsap.to(".nav-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });

      // ── Hide on scroll down, reveal on scroll up, compact state ─
      showAnim.current = gsap
        .from(headerRef.current, {
          yPercent: -140,
          paused: true,
          duration: 0.45,
          ease: "power3.out",
        })
        .progress(1);

      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const y = self.scroll();
          headerRef.current?.setAttribute("data-scrolled", String(y > 40));
          if (openRef.current) return;
          if (self.direction === -1 || y < 160) showAnim.current?.play();
          else showAnim.current?.reverse();
        },
      });

      // ── Mobile menu timeline ───────────────────────────────────
      menuTl.current = gsap
        .timeline({ paused: true, defaults: { ease: "power4.inOut" } })
        .to(".burger-top", { y: 4, rotate: 45, duration: 0.5 }, 0)
        .to(".burger-bot", { y: -4, rotate: -45, duration: 0.5 }, 0)
        .fromTo(
          menuRef.current,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9 },
          0,
        )
        .from(
          ".m-link-inner",
          { yPercent: 120, rotate: 4, duration: 0.9, stagger: 0.06, ease: "power4.out" },
          0.45,
        )
        .from(".m-meta", { y: 24, opacity: 0, duration: 0.6, stagger: 0.06, ease: "power3.out" }, 0.7);

      return () => mm.revert();
    },
    { scope: root },
  );

  // ── Sliding hover indicator ──────────────────────────────────
  const moveIndicator = (el: HTMLElement | null) => {
    const ind = indicatorRef.current;
    if (!ind) return;
    if (!el) {
      gsap.to(ind, { opacity: 0, scale: 0.9, duration: 0.3, ease: "power2.out" });
      return;
    }
    const first = gsap.getProperty(ind, "opacity") === 0;
    gsap.to(ind, {
      x: el.offsetLeft,
      width: el.offsetWidth,
      opacity: 1,
      scale: 1,
      duration: first ? 0 : 0.55,
      ease: "power3.out",
    });
  };

  const resetIndicator = () => {
    const activeEl = listRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    moveIndicator(activeEl ?? null);
  };

  // Follow the active section when not hovering
  useEffect(() => {
    if (listRef.current?.matches(":hover")) return;
    resetIndicator();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  // ── Magnetic CTA ─────────────────────────────────────────────
  const onCtaMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const btn = e.currentTarget;
    const r = btn.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    gsap.to(btn, { x: dx * 0.25, y: dy * 0.35, duration: 0.4, ease: "power3.out" });
    gsap.to(btn.querySelector(".nav-cta-label"), { x: dx * 0.1, y: dy * 0.12, duration: 0.4, ease: "power3.out" });
  };
  const onCtaLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const btn = e.currentTarget;
    gsap.to([btn, btn.querySelector(".nav-cta-label")], { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.35)" });
  };

  // ── Active section tracking ──────────────────────────────────
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    const onTop = () => window.scrollY < 200 && setActive("");
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);

  // ── Menu open / close ────────────────────────────────────────
  useEffect(() => {
    openRef.current = open;
    const tl = menuTl.current;
    if (!tl) return;
    if (open) {
      showAnim.current?.play();
      tl.timeScale(1).play();
    } else {
      tl.timeScale(1.5).reverse();
    }
    document.documentElement.style.overflow = open ? "hidden" : "";

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Close the mobile menu if the viewport grows to desktop
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div ref={root}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-blue focus:px-4 focus:py-2 focus:text-navy"
      >
        Skip to content
      </a>

      <header
        ref={headerRef}
        data-scrolled="false"
        className="group/nav fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
      >
        <nav
          aria-label="Primary"
          className="nav-shell relative mx-auto flex max-w-6xl items-center justify-between gap-4 overflow-hidden rounded-full border border-white/10 bg-navy/75 py-2.5 pl-3 pr-2.5 shadow-[0_10px_40px_-12px_rgba(7,23,45,0.55)] backdrop-blur-xl backdrop-saturate-150 transition-[padding,background-color,box-shadow] duration-500 group-data-[scrolled=true]/nav:bg-navy/90 group-data-[scrolled=true]/nav:py-1.5 group-data-[scrolled=true]/nav:shadow-[0_16px_50px_-12px_rgba(7,23,45,0.7)] sm:pl-4"
        >
          {/* Logo */}
          <a href="#home" className="group flex items-center gap-3" aria-label="Ralph Gumatay — home">
            {/* GSAP animates .nav-mark's transform on load, so the CSS hover transition lives on the inner span */}
            <span className="nav-mark shrink-0">
              <span className="flex h-11 w-9 items-center justify-center transition-transform duration-500 group-hover:-rotate-6">
                <Image
                  src="/images/ralph-monogram-white.png"
                  alt=""
                  width={215}
                  height={256}
                  priority
                  className="h-full w-auto"
                />
              </span>
            </span>
            <span className="flex flex-col text-[11px] font-bold uppercase leading-[1.2] tracking-[0.16em] text-white">
              <span className="nav-logo-line overflow-hidden">
                <span className="block">Ralph</span>
              </span>
              <span className="nav-logo-line overflow-hidden">
                <span className="block text-blue">Gumatay</span>
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <ul
            ref={listRef}
            onMouseLeave={resetIndicator}
            className="relative hidden items-center lg:flex"
          >
            <span
              ref={indicatorRef}
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 h-full rounded-full bg-white/[0.08] opacity-0"
            />
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id} className="nav-link">
                  <a
                    href={`#${link.id}`}
                    data-id={link.id}
                    aria-current={isActive ? "location" : undefined}
                    onMouseEnter={(e) => moveIndicator(e.currentTarget)}
                    onFocus={(e) => moveIndicator(e.currentTarget)}
                    className={`group relative flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[14px] font-medium transition-colors duration-300 ${
                      isActive ? "text-white" : "text-[#d0d9e5]/75 hover:text-white"
                    }`}
                  >
                    <span className="font-mono text-[10px] text-white/35 transition-colors group-hover:text-blue">
                      {link.num}
                    </span>
                    <span className="relative block overflow-hidden leading-5">
                      <span className="block transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:-translate-y-full">
                        {link.label}
                      </span>
                      <span className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:translate-y-0">
                        {link.label}
                      </span>
                    </span>
                    <span
                      className={`absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-blue transition-all duration-300 ${
                        isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              onMouseMove={onCtaMove}
              onMouseLeave={onCtaLeave}
              className="nav-cta group relative hidden items-center gap-2.5 overflow-hidden rounded-full bg-blue py-3 pl-4 pr-5 text-[14px] font-semibold text-navy sm:flex"
            >
              <span className="absolute inset-0 translate-y-full rounded-full bg-[#b0d1ff] transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:translate-y-0" />
              <span className="nav-cta-label relative flex items-center gap-2.5">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                Let&apos;s connect
                <svg
                  viewBox="0 0 16 16"
                  className="size-3.5 transition-transform duration-500 group-hover:rotate-45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden
                >
                  <path d="M4 12 12 4M5.5 4H12v6.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="nav-burger grid size-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-blue hover:text-navy lg:hidden"
            >
              <span className="flex w-[18px] flex-col gap-[6px]">
                <span className="burger-top block h-[2px] w-full rounded bg-current" />
                <span className="burger-bot block h-[2px] w-full rounded bg-current" />
              </span>
            </button>
          </div>

          {/* Scroll progress */}
          <span
            aria-hidden
            className="nav-progress pointer-events-none absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-bright via-blue to-white/30"
          />
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        inert={!open}
        aria-hidden={!open}
        style={{ clipPath: "inset(0% 0% 100% 0%)" }}
        className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-navy px-6 pb-10 pt-32 text-white sm:px-10 lg:hidden"
      >
        <div aria-hidden className="pointer-events-none absolute -right-32 top-1/3 size-96 rounded-full bg-bright/30 blur-3xl" />

        <ul className="relative flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.id} className="overflow-hidden">
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="m-link-inner group flex items-baseline gap-4 py-1"
              >
                <span className="font-mono text-xs text-white/40">{link.num}</span>
                <span
                  className={`font-display text-5xl font-[650] leading-[1.1] tracking-[-0.045em] transition-all duration-500 group-hover:translate-x-3 group-hover:text-blue sm:text-6xl ${
                    active === link.id ? "text-blue" : ""
                  }`}
                >
                  {link.label}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="relative mt-12 flex flex-col gap-8">
          <a
            href={CALENDLY}
            target="_blank"
            rel="noopener noreferrer"
            className="m-meta inline-flex w-fit items-center gap-2 rounded-full bg-blue px-6 py-3.5 text-sm font-semibold text-navy transition-colors hover:bg-[#b0d1ff]"
          >
            Book a discovery call
            <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M4 12 12 4M5.5 4H12v6.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          <div className="m-meta grid gap-1 text-sm">
            <span className="text-xs uppercase tracking-[0.2em] text-[#a0bad5]">Get in touch</span>
            <a href="mailto:jacer03171988@gmail.com" className="w-fit hover:text-blue">
              jacer03171988@gmail.com
            </a>
            <a href="https://wa.me/639428431788" target="_blank" rel="noopener noreferrer" className="w-fit hover:text-blue">
              WhatsApp · +63 942 843 1788
            </a>
          </div>

          <ul className="m-meta flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#d0d9e5]/70">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>

          <p className="m-meta text-xs text-white/40">Part-time preferred · Full-time opportunities welcome</p>
        </div>
      </div>
    </div>
  );
}

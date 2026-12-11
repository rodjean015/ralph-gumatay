"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollToPlugin, ScrollTrigger, useGSAP);

const NAV = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#tools", label: "Tools" },
  { href: "#contact", label: "Contact" },
];

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ralph-raymond-gumatay/",
    icon: (
      <path
        fill="currentColor"
        d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A1.97 1.97 0 1 0 5.3 6.94 1.97 1.97 0 0 0 5.25 3ZM20.44 13.3c0-3.1-1.66-4.98-4.27-4.98a3.7 3.7 0 0 0-3.33 1.83V8.5H9.6V20h3.38v-6.1c0-1.6.6-2.62 1.98-2.62 1.33 0 2.1.92 2.1 2.62V20h3.38v-6.7Z"
      />
    ),
  },
  {
    label: "Upwork",
    href: "https://www.upwork.com/freelancers/~01a2498b222e458614",
    icon: (
      <path
        fill="currentColor"
        d="M17.5 7.2a4.4 4.4 0 0 0-4.3 3.5 15 15 0 0 1-1.8-3.4H9.2v5.4a2 2 0 1 1-4 0V7.3H3v5.4a4.2 4.2 0 0 0 8.4 0v-.9c.4.8.9 1.6 1.4 2.3L11.6 20h2.3l.8-4a5.3 5.3 0 0 0 2.8.8 4.8 4.8 0 0 0 0-9.6Zm0 7.4a4 4 0 0 1-2.3-.8l.2-.9v-.1c.2-1 .8-2.5 2.1-2.5a2.2 2.2 0 0 1 0 4.3Z"
      />
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/ralphraymond.gumatay",
    icon: (
      <path
        fill="currentColor"
        d="M13.5 21v-7.6h2.6l.4-3h-3v-1.9c0-.9.2-1.5 1.5-1.5h1.6V4.3a21 21 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z"
      />
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/ralph_gumatay/",
    icon: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
      </>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/639428431788",
    icon: (
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z"
      />
    ),
  },
];

const WORDMARK = "GUMATAY";
const MARQUEE = ["Thoughtful support", "Behind the scenes", "Lead generation", "Admin support", "Social media"];

/*
 * Animation rule (same as the other sections): an element GSAP moves never also
 * carries a CSS `transition-transform`; hover effects go on an inner element.
 */
export default function Footer() {
  const root = useRef<HTMLElement>(null);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(window, { scrollTo: 0, duration: reduce ? 0 : 1.4, ease: "power4.inOut" });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Back-to-top ring tracks page progress (useful even with reduced motion)
      const ring = root.current?.querySelector<SVGCircleElement>(".totop-ring");
      const btn = root.current?.querySelector<HTMLElement>(".totop");
      if (ring && btn) {
        const len = 2 * Math.PI * 22;
        gsap.set(ring, { strokeDasharray: len, strokeDashoffset: len });
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            gsap.set(ring, { strokeDashoffset: len * (1 - self.progress) });
            const show = self.scroll() > window.innerHeight * 0.8;
            if (show !== btn.dataset.show?.includes("1")) {
              btn.dataset.show = show ? "1" : "0";
              gsap.to(btn, {
                autoAlpha: show ? 1 : 0,
                scale: show ? 1 : 0.6,
                duration: 0.4,
                ease: show ? "back.out(2)" : "power2.in",
                overwrite: true,
              });
            }
          },
        });
      }

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // ── Reveal from underneath: content starts lifted & catches up ─
        gsap.fromTo(
          ".footer-inner",
          { yPercent: -35, opacity: 0.4 },
          {
            yPercent: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true },
          },
        );

        // ── Giant wordmark: letters rise with scroll (scrubbed) ─
        gsap.fromTo(
          ".footer-letter",
          { yPercent: 105 },
          {
            yPercent: 0,
            ease: "power2.out",
            stagger: 0.08,
            scrollTrigger: { trigger: ".footer-wordmark", start: "top bottom", end: "bottom bottom", scrub: 0.8 },
          },
        );

        // ── Velocity-aware marquee: reverses with scroll direction ─
        const loop = gsap.to(".footer-marquee-track", { xPercent: -50, duration: 30, ease: "none", repeat: -1 });
        // Start far from time 0 so a negative timeScale (scrolling up) never runs out of room
        loop.totalTime(loop.duration() * 1000);
        let dir = 1;
        let speedTl: gsap.core.Timeline | undefined;
        ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            dir = self.direction;
            const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(self.getVelocity()) / 400);
            speedTl?.kill();
            speedTl = gsap
              .timeline()
              .to(loop, { timeScale: dir * boost, duration: 0.2 })
              .to(loop, { timeScale: dir, duration: 1, ease: "power2.out" });
          },
        });

        // ── Hover: letters hop, socials jelly ──────────────────
        const cleanups: (() => void)[] = [];
        gsap.utils.toArray<HTMLElement>(".footer-letter-hop").forEach((el) => {
          const hop = () => {
            gsap.killTweensOf(el);
            gsap
              .timeline()
              .to(el, { yPercent: -14, scaleY: 1.08, duration: 0.25, ease: "power2.out" })
              .to(el, { yPercent: 0, scaleY: 1, duration: 0.9, ease: "elastic.out(1, 0.35)" });
          };
          el.addEventListener("mouseenter", hop);
          cleanups.push(() => el.removeEventListener("mouseenter", hop));
        });
        gsap.utils.toArray<HTMLElement>(".footer-social-jelly").forEach((el) => {
          const jelly = () =>
            gsap.fromTo(
              el,
              { scaleX: 1, scaleY: 1 },
              {
                keyframes: [
                  { scaleX: 1.25, scaleY: 0.8, duration: 0.12 },
                  { scaleX: 0.85, scaleY: 1.18, duration: 0.12 },
                  { scaleX: 1.08, scaleY: 0.94, duration: 0.12 },
                  { scaleX: 1, scaleY: 1, duration: 0.5, ease: "elastic.out(1, 0.3)" },
                ],
                overwrite: true,
              },
            );
          el.addEventListener("mouseenter", jelly);
          cleanups.push(() => el.removeEventListener("mouseenter", jelly));
        });

        // ── Columns fade up once ───────────────────────────────
        gsap.from(".footer-col", {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".footer-cols", start: "top 92%", toggleActions: "play none none reverse" },
        });

        return () => cleanups.forEach((fn) => fn());
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <footer ref={root} className="relative overflow-hidden bg-[#050f1f] text-white">
      <div className="footer-inner">
        {/* ── Marquee ── */}
        <div className="border-y border-white/10 py-5">
          <div className="overflow-hidden" style={{
              maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
              WebkitMaskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
            }}>
            <div className="footer-marquee-track flex w-max">
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
                  {[...MARQUEE, ...MARQUEE].map((m, i) => (
                    <li key={i} className="flex items-center whitespace-nowrap font-display text-2xl font-[650] tracking-[-0.04em] text-white/80 sm:text-3xl">
                      <span className="px-7">{m}</span>
                      <span aria-hidden className="text-blue">✦</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>

        {/* ── Columns ── */}
        <div className="footer-cols mx-auto grid max-w-6xl gap-12 px-6 pb-10 pt-16 md:grid-cols-[1.3fr_0.7fr_1fr]">
          <div className="footer-col">
            <a href="#home" className="inline-flex items-center gap-3" aria-label="Ralph Gumatay — back to top">
              <span className="flex h-11 w-9 items-center justify-center">
                <Image src="/images/ralph-monogram-white.png" alt="" width={215} height={256} className="h-full w-auto" />
              </span>
              <span className="text-[11px] font-bold uppercase leading-[1.2] tracking-[0.16em]">
                Ralph
                <br />
                <span className="text-blue">Gumatay</span>
              </span>
            </a>
            <p className="mt-6 max-w-xs text-[15px] leading-[1.7] text-[#a9bacc]">
              Thoughtful support. Behind the scenes.
            </p>
            <a
              href="https://calendly.com/ralphraymondgumatay/discovery-call"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-blue hover:text-white"
            >
              Book a discovery call ↗
            </a>
          </div>

          <nav aria-label="Footer" className="footer-col">
            <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#53708f]">Explore</p>
            <ul className="mt-5 space-y-2.5">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="group inline-flex items-center gap-2 text-[15px] text-[#d0d9e5] hover:text-white">
                    <span className="h-px w-0 bg-blue transition-all duration-300 group-hover:w-4" />
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#53708f]">Connect</p>
            <a href="mailto:jacer03171988@gmail.com" className="mt-5 block text-[15px] text-[#d0d9e5] hover:text-white">
              jacer03171988@gmail.com
            </a>
            <ul aria-label="Social profiles" className="mt-6 flex flex-wrap gap-2.5">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="footer-social-jelly grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-[#d0d9e5] transition-colors hover:border-blue hover:bg-blue hover:text-navy"
                  >
                    <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
                      {s.icon}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Giant wordmark ── */}
        {/* <div className="footer-wordmark mx-auto max-w-6xl overflow-hidden px-6">
          <p
            aria-hidden
            className="flex select-none justify-between font-display text-[clamp(64px,17vw,236px)] font-[750] leading-[0.82] tracking-[-0.06em]"
          >
            {WORDMARK.split("").map((ch, i) => (
              <span key={i} className="footer-letter inline-block">
                <span className="footer-letter-hop inline-block origin-bottom bg-gradient-to-b from-white/90 to-blue/30 bg-clip-text text-transparent">
                  {ch}
                </span>
              </span>
            ))}
          </p>
        </div> */}

        {/* ── Bottom bar ── */}
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/10 px-6 py-6 text-[12px] text-[#7f93aa] sm:flex-row">
          <span>© 2026 Ralph Gumatay</span>
          <span>Lead generation · Administrative VA · Social media management</span>
        </div>
      </div>

      {/* ── Back to top (fixed) ── */}
      <button
        type="button"
        onClick={toTop}
        aria-label="Back to top"
        className="totop invisible fixed bottom-6 right-6 z-40 grid size-14 place-items-center rounded-full bg-navy/90 text-blue opacity-0 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] backdrop-blur"
      >
        <svg viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90" aria-hidden>
          <circle cx="24" cy="24" r="22" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
          <circle className="totop-ring" cx="24" cy="24" r="22" fill="none" stroke="#79b2ff" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="relative text-lg">↑</span>
      </button>
    </footer>
  );
}

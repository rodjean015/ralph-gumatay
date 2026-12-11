"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CALENDLY = "https://calendly.com/ralphraymondgumatay/discovery-call";

const SPECIALTIES = ["Lead Generation", "Contact Enrichment", "Administrative VA", "Social Media Management"];

const INDUSTRIES = [
  "Finance & mortgage brokers",
  "Real estate & buyer’s agents",
  "Marketing agencies",
  "Business owners",
  "Business valuators",
  "Construction businesses",
  "Travel & other businesses",
];

const STATS = [
  { value: 11, suffix: "+", label: "Years corporate experience" },
  { value: 4, suffix: "", label: "Core support services" },
  { value: 7, suffix: "", label: "Industries supported" },
];

function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M4 16 16 4M4 4h12v12" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/*
 * Animation rule for this file: an element GSAP moves never also carries a CSS
 * `transition-transform`. Hover effects live on an inner element instead,
 * otherwise the two fight and GSAP can record the wrong end state.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Start states that must exist before first paint
        const underline = root.current?.querySelector<SVGPathElement>(".hero-underline path");
        const underlineLen = underline?.getTotalLength() ?? 0;
        if (underline) gsap.set(underline, { strokeDasharray: underlineLen, strokeDashoffset: underlineLen });
        const counters = gsap.utils.toArray<HTMLElement>("[data-count]");
        counters.forEach((el) => (el.textContent = "0"));

        // ── Intro timeline ─────────────────────────────────────
        const tl = gsap.timeline({ defaults: { ease: "power4.out" }, delay: 0.35 });

        tl.from(".hero-orb", { scale: 0.4, opacity: 0, duration: 2, stagger: 0.2, ease: "power2.out" }, 0)
          .from(".hero-grid", { opacity: 0, duration: 1.6, ease: "power1.out" }, 0)
          .from(".hero-eyebrow", { y: 20, opacity: 0, duration: 0.8 }, 0.2)
          .from(".hero-line", { yPercent: 115, rotate: 3, duration: 1.1, stagger: 0.09 }, 0.3)
          // Draw the underline under "operations."
          .to(underline ?? {}, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, 0.95)
          .from(".hero-fade", { y: 24, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.85)
          .from(".hero-chip", { y: 16, scale: 0.9, opacity: 0, duration: 0.6, stagger: 0.07, ease: "back.out(2)" }, 1)
          .from(".hero-stat", { y: 20, opacity: 0, duration: 0.7, stagger: 0.1 }, 1.2)
          .add(() => {
            counters.forEach((el) => {
              const end = Number(el.dataset.count);
              const counter = { v: 0 };
              gsap.to(counter, {
                v: end,
                duration: 1.6,
                ease: "power2.out",
                onUpdate: () => {
                  el.textContent = String(Math.round(counter.v));
                },
              });
            });
          }, 1.25)
          // Visual side
          .from(".hero-orbit", { scale: 0.6, opacity: 0, duration: 1.6, stagger: 0.15, ease: "expo.out" }, 0.4)
          .fromTo(
            ".hero-portrait",
            { clipPath: "inset(100% 0% 0% 0% round 165px 165px 24px 24px)", y: 60 },
            { clipPath: "inset(0% 0% 0% 0% round 165px 165px 24px 24px)", y: 0, duration: 1.4, ease: "expo.out" },
            0.5,
          )
          .from(".hero-portrait-img", { scale: 1.35, duration: 1.8, ease: "expo.out" }, 0.5)
          .from(".hero-portrait-text", { y: 16, opacity: 0, duration: 0.7 }, 1.1)
          .from(".hero-float", { scale: 0.6, opacity: 0, duration: 0.9, stagger: 0.18, ease: "back.out(1.8)" }, 1.3)
          .from(".hero-strip", { y: 30, opacity: 0, duration: 1 }, 1.4);

        // ── Ambient loops ──────────────────────────────────────
        gsap.to(".hero-orbit-a", { rotate: 360, duration: 40, repeat: -1, ease: "none" });
        gsap.to(".hero-orb-one", { x: 40, y: -30, duration: 9, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(".hero-orb-two", { x: -50, y: 40, duration: 11, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(".hero-bob-a", { y: -8, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(".hero-bob-b", { y: 8, duration: 3.6, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.6 });
        gsap.to(".hero-bar", {
          scaleY: 0.35,
          duration: 0.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: { each: 0.2, from: "random" },
        });
        gsap.to(".hero-scroll-dot", { y: 14, opacity: 0, duration: 1.4, repeat: -1, ease: "power2.in" });

        // ── Industry marquee ───────────────────────────────────
        const marquee = gsap.to(".hero-marquee-track", { xPercent: -50, duration: 38, repeat: -1, ease: "none" });
        const strip = root.current?.querySelector(".hero-marquee");
        const slow = () => gsap.to(marquee, { timeScale: 0.2, duration: 0.6 });
        const fast = () => gsap.to(marquee, { timeScale: 1, duration: 0.6 });
        strip?.addEventListener("mouseenter", slow);
        strip?.addEventListener("mouseleave", fast);

        // ── Mouse parallax (desktop pointers only) ─────────────
        const layers = gsap.utils.toArray<HTMLElement>("[data-depth]").map((el) => ({
          depth: Number(el.dataset.depth),
          x: gsap.quickTo(el, "x", { duration: 1, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration: 1, ease: "power3.out" }),
        }));
        const onMove = (e: MouseEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          layers.forEach((l) => {
            l.x(nx * l.depth);
            l.y(ny * l.depth);
          });
        };
        const fine = window.matchMedia("(pointer: fine)").matches;
        if (fine) root.current?.addEventListener("mousemove", onMove);

        // ── Scroll-out parallax ────────────────────────────────
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to(".hero-copy", { yPercent: -18, opacity: 0.2, ease: "none", scrollTrigger: st });
        gsap.to(".hero-visual", { yPercent: -8, ease: "none", scrollTrigger: st });
        gsap.to(".hero-orbs", { yPercent: 25, ease: "none", scrollTrigger: st });

        return () => {
          strip?.removeEventListener("mouseenter", slow);
          strip?.removeEventListener("mouseleave", fast);
          root.current?.removeEventListener("mousemove", onMove);
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="home" className="relative overflow-hidden bg-navy text-white">
      {/* ── Background ─────────────────────────────────────── */}
      <div
        aria-hidden
        className="hero-grid pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(121,178,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(121,178,255,0.07) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 80% 70% at 60% 40%, black 30%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 60% 40%, black 30%, transparent 80%)",
        }}
      />
      <div aria-hidden className="hero-orbs pointer-events-none absolute inset-0">
        <div data-depth="-30" className="absolute -right-32 top-10">
          <div className="hero-orb hero-orb-one size-[34rem] rounded-full bg-bright/25 blur-[110px]" />
        </div>
        <div data-depth="-20" className="absolute -left-40 bottom-0">
          <div className="hero-orb hero-orb-two size-[28rem] rounded-full bg-blue/15 blur-[110px]" />
        </div>
      </div>

      {/* ── Main grid ──────────────────────────────────────── */}
      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 pb-16 pt-36 lg:min-h-[calc(100svh-120px)] lg:grid-cols-[minmax(0,1fr)_460px] lg:gap-6 xl:grid-cols-[minmax(0,1fr)_500px] lg:pt-32">
        {/* Copy */}
        <div className="hero-copy">
          {/* <p className="hero-eyebrow flex items-center text-[11px] font-bold uppercase tracking-[0.15em] text-[#a0bad5]">
            <span className="mr-2.5 inline-block size-1.5 rounded-full bg-blue" />
            Ralph Gumatay · Virtual Assistant
          </p> */}

          <h1 className="my-8 text-[clamp(46px,6.4vw,92px)] font-[650] leading-[1.02] tracking-[-0.065em]">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hero-line block">Better leads.</span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hero-line block">
                Organized{" "}
                <em className="relative inline-block not-italic text-[#95c4ff]">
                  operations.
                  <svg
                    aria-hidden
                    viewBox="0 0 300 20"
                    preserveAspectRatio="none"
                    className="hero-underline absolute -bottom-[0.06em] left-0 h-[0.16em] w-full"
                  >
                    <path
                      d="M3 14 C 70 4, 150 4, 297 10"
                      fill="none"
                      stroke="#357cf5"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </em>
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hero-line block text-[#bcc9d9]">More time for clients.</span>
            </span>
          </h1>

          <p className="hero-fade max-w-xl text-lg leading-relaxed text-[#a9bacc]">
            I help{" "}
            <strong className="font-semibold text-white">
              marketing agencies, finance brokers and real estate professionals
            </strong>{" "}
            with lead generation, contact enrichment, administrative support and social media management.
          </p>

          <ul className="mt-7 flex flex-wrap gap-2" aria-label="Specialties">
            {SPECIALTIES.map((s) => (
              <li
                key={s}
                className="hero-chip rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-[13px] text-[#d0d9e5] backdrop-blur-sm transition-colors hover:border-blue/60 hover:text-white"
              >
                {s}
              </li>
            ))}
          </ul>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-white/10 pt-7">
            {STATS.map((s) => (
              <div key={s.label} className="hero-stat">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-[650] tracking-[-0.05em] text-white">
                  <span data-count={s.value}>{s.value}</span>
                  <span className="text-blue">{s.suffix}</span>
                </dd>
                <dd aria-hidden className="mt-1 text-[12px] leading-snug text-[#a0bad5]">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual */}
        <div className="mx-auto flex w-full max-w-[460px] flex-col lg:mr-0 lg:max-w-[500px]">
        <div className="hero-visual relative h-[540px] w-full sm:h-[580px]">
          {/* Single slow orbit ring behind the portrait */}
          <div data-depth="12" aria-hidden className="absolute inset-0 grid place-items-center">
            <div className="hero-orbit hero-orbit-a relative size-[440px] rounded-full border border-dashed border-blue/15 sm:size-[480px]">
              <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue shadow-[0_0_16px_#79b2ff]" />
            </div>
          </div>

          {/* Portrait */}
          <div data-depth="-12" className="absolute inset-0 grid place-items-center">
            <figure className="hero-portrait w-[290px] rounded-[150px_150px_24px_24px] border border-white/10 bg-[#0f2340]/90 p-2 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)] sm:w-[320px] sm:rounded-[165px_165px_24px_24px]">
              <div className="overflow-hidden rounded-[142px_142px_18px_18px] sm:rounded-[157px_157px_18px_18px]">
                <Image
                  src="/images/ralph-professional.webp"
                  alt="Ralph Gumatay in a navy polo with a laptop"
                  width={976}
                  height={1075}
                  priority
                  sizes="320px"
                  className="hero-portrait-img h-[330px] w-full object-cover object-[center_25%] sm:h-[370px]"
                />
              </div>
              <figcaption className="hero-portrait-text flex items-center justify-between gap-3 px-4 pb-2.5 pt-4">
                <span>
                  <strong className="block text-[15px] font-semibold tracking-[-0.01em]">Your extra pair of hands.</strong>
                  <span className="mt-0.5 block text-[12px] text-[#a9bacc]">Detail-minded · Adaptable · On your team</span>
                </span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-blue text-navy">
                  <Arrow className="size-3.5" />
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Floating chip: top-right, above the head and beside the arch */}
          <div data-depth="-26" className="absolute right-0 top-[5%] sm:-right-4">
            <div className="hero-float hero-bob-b flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0f2340]/80 py-2.5 pl-2.5 pr-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md">
              <span className="flex size-9 items-end justify-center gap-[3px] rounded-xl bg-white/[0.06] pb-2" aria-hidden>
                {[0.45, 0.8, 0.6].map((h, i) => (
                  <i key={i} className="hero-bar block w-1 origin-bottom rounded-sm bg-blue" style={{ height: `${h * 18}px` }} />
                ))}
              </span>
              <span>
                <strong className="block text-[13px] font-semibold">Keep the backend moving</strong>
                <span className="block text-[11px] text-[#a9bacc]">Research · Admin · Social</span>
              </span>
            </div>
          </div>

          {/* Floating chip: lower-left, over the shoulder (clear of face and caption) */}
          <div data-depth="-34" className="absolute left-0 top-[56%] sm:-left-6">
            <div className="hero-float hero-bob-a flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0f2340]/80 py-2.5 pl-2.5 pr-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md">
              <span className="grid size-9 place-items-center rounded-xl bg-blue text-navy" aria-hidden>
                <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M3.5 8.5 6.5 11.5 12.5 5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span>
                <strong className="block text-[13px] font-semibold">Every detail, accounted for</strong>
                <span className="block text-[11px] text-[#a9bacc]">Clear trackers · Agreed priorities</span>
              </span>
            </div>
          </div>
        </div>

          {/* Calls to action */}
          <div className="mt-2">
            <div className="hero-fade flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              <a
                href={CALENDLY}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-8 rounded-lg bg-blue px-6 py-4 text-sm font-[650] text-navy shadow-[0_10px_40px_-10px_rgba(121,178,255,0.6)] transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[#b0d1ff]"
              >
                Book a discovery call
                <span className="grid size-7 place-items-center rounded-full bg-navy/10 transition-transform duration-500 group-hover:rotate-45">
                  <Arrow className="size-3.5" />
                </span>
              </a>
              <a href="#work" className="group inline-flex items-center gap-4 text-sm font-medium text-[#d0d9e5] hover:text-white">
                Explore my work
                <span className="relative block h-5 overflow-hidden">
                  <span className="block transition-transform duration-500 group-hover:translate-y-full">↓</span>
                  <span className="absolute inset-0 -translate-y-full transition-transform duration-500 group-hover:translate-y-0">
                    ↓
                  </span>
                </span>
              </a>
            </div>

            <p className="hero-fade mt-5 flex items-center justify-center gap-2.5 text-[13px] text-[#a0bad5]">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              Part-time preferred · Full-time opportunities welcome
            </p>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-28 left-1/2 hidden h-10 w-6 -translate-x-1/2 justify-center rounded-full border border-white/20 pt-2 lg:flex"
      >
        <span className="hero-scroll-dot block size-1.5 rounded-full bg-blue" />
      </a>

      {/* ── Industry strip ─────────────────────────────────── */}
      <div className="hero-strip relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl items-center gap-8 px-6 py-6">
          <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.15em] text-[#a0bad5]">
            Support across industries
          </span>
          <div
            className="hero-marquee relative flex-1 overflow-hidden"
            style={{
              maskImage: "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
              WebkitMaskImage: "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
            }}
          >
            <div className="hero-marquee-track flex w-max">
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
                  {INDUSTRIES.map((ind) => (
                    <li key={ind} className="flex items-center whitespace-nowrap text-sm text-[#d0d9e5]">
                      <span className="px-6">{ind}</span>
                      <span className="size-1 rounded-full bg-blue/60" aria-hidden />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

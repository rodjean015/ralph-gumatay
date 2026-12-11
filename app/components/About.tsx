"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TAGS = ["Australia focused", "Remote support", "Client confidentiality"];

const VALUES = [
  {
    title: "Stewardship",
    body: "I protect your brand, respect confidential information and treat your business with the same care as my own.",
    icon: (
      <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6L12 3Zm-3 9 2 2 4-4" />
    ),
  },
  {
    title: "Client Value Creation",
    body: "I focus on work that supports your priorities and long-term growth, with reliable support that adds value to your business.",
    icon: <path d="M4 19h16M6 15l4-4 3 3 5-6m0 0h-3.5M18 8v3.5" />,
  },
  {
    title: "Integrity",
    body: "I communicate transparently, follow through on commitments and keep progress, pending items and next steps clear.",
    icon: <path d="M5 12.5 9.5 17 19 7.5M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />,
  },
];

/** Splits text into word spans so GSAP can animate each word. */
function Words({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className={`inline-block ${className}`}>
          {w}
          {" "}
        </span>
      ))}
    </>
  );
}

/** A phrase that gets a highlighter-pen sweep when scrolled into view. */
function Mark({ children }: { children: ReactNode }) {
  return (
    <span
      className="about-mark bg-no-repeat font-medium text-ink"
      style={{
        backgroundImage: "linear-gradient(rgba(121,178,255,0.38), rgba(121,178,255,0.38))",
        backgroundSize: "100% 38%",
        backgroundPosition: "0 88%",
      }}
    >
      {children}
    </span>
  );
}

/*
 * Animation rule (same as Hero): an element GSAP moves never also carries a
 * CSS `transition-transform`; hover effects go on an inner element.
 */
export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // ── Giant "01" drifts sideways while the section scrolls ─
        gsap.fromTo(
          ".about-bignum",
          { xPercent: 8 },
          {
            xPercent: -12,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );

        // ── Intro statement: words light up as you scroll (scrubbed) ─
        gsap.fromTo(
          ".about-intro-word",
          { opacity: 0.12 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: ".about-intro", start: "top 85%", end: "top 40%", scrub: 0.6 },
          },
        );

        // ── Photo: opens from the centre, image parallax inside ─
        gsap.fromTo(
          ".about-photo",
          { clipPath: "inset(18% 18% 18% 18% round 24px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 24px)",
            ease: "power2.out",
            scrollTrigger: { trigger: ".about-photo", start: "top 90%", end: "top 35%", scrub: 0.8 },
          },
        );
        gsap.fromTo(
          ".about-photo-img",
          { yPercent: -10, scale: 1.25 },
          {
            yPercent: 10,
            scale: 1.1,
            ease: "none",
            scrollTrigger: { trigger: ".about-photo", start: "top bottom", end: "bottom top", scrub: true },
          },
        );
        gsap.from(".about-caption", {
          x: -30,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ".about-photo", start: "top 45%", toggleActions: "play none none reverse" },
        });

        // ── Heading: words rise out of a blur ──────────────────
        gsap.from(".about-h2-word", {
          y: 40,
          opacity: 0,
          filter: "blur(12px)",
          duration: 1,
          stagger: 0.05,
          ease: "power3.out",
          scrollTrigger: { trigger: ".about-h2", start: "top 82%", toggleActions: "play none none reverse" },
        });

        // ── Paragraphs: slide in one after another ─────────────
        gsap.utils.toArray<HTMLElement>(".about-para").forEach((p) => {
          gsap.from(p, {
            y: 34,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: p, start: "top 88%", toggleActions: "play none none reverse" },
          });
        });

        // ── Highlighter sweep on key phrases ───────────────────
        gsap.utils.toArray<HTMLElement>(".about-mark").forEach((m) => {
          gsap.fromTo(
            m,
            { backgroundSize: "0% 38%" },
            {
              backgroundSize: "100% 38%",
              duration: 0.9,
              ease: "power2.inOut",
              scrollTrigger: { trigger: m, start: "top 78%", toggleActions: "play none none reverse" },
            },
          );
        });

        // ── "My approach": accent line grows, then the text ────
        const approach = gsap.timeline({
          scrollTrigger: { trigger: ".about-approach", start: "top 85%", toggleActions: "play none none reverse" },
        });
        approach
          .from(".about-approach-line", { scaleY: 0, duration: 0.7, ease: "power3.inOut" })
          .from(".about-approach-text", { x: -20, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" }, "-=0.3");

        // ── Tags: elastic drop ─────────────────────────────────
        gsap.from(".about-tag", {
          y: -30,
          opacity: 0,
          rotate: () => gsap.utils.random(-12, 12),
          duration: 1.1,
          stagger: 0.1,
          ease: "elastic.out(1, 0.5)",
          scrollTrigger: { trigger: ".about-tags", start: "top 90%", toggleActions: "play none none reverse" },
        });

        // ── Values heading: mask reveal per line ───────────────
        gsap.from(".about-values-line", {
          yPercent: 110,
          duration: 1,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: { trigger: ".about-values-head", start: "top 80%", toggleActions: "play none none reverse" },
        });
        gsap.from(".about-values-sub", {
          opacity: 0,
          y: 20,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".about-values-head", start: "top 75%", toggleActions: "play none none reverse" },
        });

        // ── Value cards: 3D flip up, then icon spin + number ───
        gsap.from(".about-value", {
          rotateX: -75,
          y: 80,
          opacity: 0,
          transformOrigin: "50% 100%",
          duration: 1.1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: ".about-values-grid", start: "top 82%", toggleActions: "play none none reverse" },
        });
        gsap.from(".about-value-icon", {
          rotate: -180,
          scale: 0,
          duration: 0.9,
          stagger: 0.15,
          delay: 0.35,
          ease: "back.out(1.8)",
          scrollTrigger: { trigger: ".about-values-grid", start: "top 82%", toggleActions: "play none none reverse" },
        });

        // ── Value cards: tilt toward the cursor ────────────────
        const cleanups: (() => void)[] = [];
        if (window.matchMedia("(pointer: fine)").matches) {
          gsap.utils.toArray<HTMLElement>(".about-value-tilt").forEach((card) => {
            const rx = gsap.quickTo(card, "rotateX", { duration: 0.6, ease: "power3.out" });
            const ry = gsap.quickTo(card, "rotateY", { duration: 0.6, ease: "power3.out" });
            const glow = card.querySelector<HTMLElement>(".about-value-glow");
            const move = (e: PointerEvent) => {
              const r = card.getBoundingClientRect();
              const px = (e.clientX - r.left) / r.width;
              const py = (e.clientY - r.top) / r.height;
              rx((0.5 - py) * 10);
              ry((px - 0.5) * 12);
              if (glow) gsap.set(glow, { x: px * r.width, y: py * r.height, xPercent: -50, yPercent: -50 });
            };
            const leave = () => {
              rx(0);
              ry(0);
            };
            card.addEventListener("pointermove", move);
            card.addEventListener("pointerleave", leave);
            cleanups.push(() => {
              card.removeEventListener("pointermove", move);
              card.removeEventListener("pointerleave", leave);
            });
          });
        }

        return () => cleanups.forEach((fn) => fn());
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" className="relative overflow-x-clip bg-background py-28 lg:py-36">
      {/* Giant outlined section number */}
      <span
        aria-hidden
        className="about-bignum pointer-events-none absolute -right-10 top-6 select-none font-display text-[clamp(180px,26vw,380px)] font-[750] leading-none tracking-[-0.08em] text-transparent"
        style={{ WebkitTextStroke: "1.5px #dbe4ee" }}
      >
        01
      </span>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          {/* ── Left: statement + photo (sticky on desktop) ── */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="flex items-center text-[11px] font-bold uppercase tracking-[0.15em] text-[#53708f]">
              <span className="mr-2.5 inline-block size-1.5 rounded-full bg-blue" />
              01 / A little about me
            </p>

            <p className="about-intro mt-7 font-display text-[clamp(34px,4vw,48px)] font-[650] leading-[1.15] tracking-[-0.055em] text-ink">
              <Words text="A little less" className="about-intro-word" />
              <br />
              <Words text="on your plate." className="about-intro-word text-[#467eae]" />
            </p>

            <figure className="relative mt-10">
              <div className="about-photo relative aspect-[4/5] overflow-hidden rounded-3xl bg-pale">
                <Image
                  src="/images/ralph-about-laptop.webp"
                  alt="Ralph using a laptop outside a café"
                  fill
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="about-photo-img object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/60 to-transparent" />
              </div>
              <figcaption className="about-caption absolute bottom-5 left-5 flex items-center gap-2.5 rounded-full bg-white/90 py-2 pl-2 pr-4 text-[13px] font-medium text-ink shadow-lg backdrop-blur">
                <span className="grid size-7 place-items-center rounded-full bg-navy text-[11px] text-blue">✦</span>
                Meet the person behind the support.
              </figcaption>
            </figure>
          </div>

          {/* ── Right: story ── */}
          <div className="lg:pt-24">
            <h2 className="about-h2 text-[clamp(34px,4.1vw,56px)] text-ink">
              <Words text="Meet Ralph." className="about-h2-word" />
              <br />
              <Words text="Your support behind the scenes." className="about-h2-word text-[#8aa0b8]" />
            </h2>

            <div className="mt-10 space-y-6 text-[17px] leading-[1.75] text-muted">
              <p className="about-para">
                I’m <strong className="font-semibold text-ink">Ralph Raymond Gumatay</strong>, a Virtual Assistant with{" "}
                <Mark>over 11 years of corporate experience</Mark> and freelance VA experience since October 2024.
              </p>
              <p className="about-para">
                I specialize in <Mark>lead generation, contact research, administrative support and social media management</Mark>
                . My corporate background includes data analysis, executive assistance, customer support, quality assurance and
                operations team leadership.
              </p>
              <p className="about-para">
                I bring these experiences into my freelance work through careful research, organized information, attention to
                detail and clear communication. Whether it’s building prospect databases, managing business content or
                supporting daily operations, my goal is to{" "}
                <Mark>help businesses stay organized and focus on what matters most</Mark>.
              </p>
            </div>

            <div className="about-approach relative mt-10 rounded-2xl bg-pale py-6 pl-8 pr-6">
              <span className="about-approach-line absolute inset-y-4 left-0 w-1 origin-top rounded-full bg-bright" />
              <strong className="about-approach-text block font-display text-lg font-[650] tracking-[-0.03em] text-ink">
                My approach
              </strong>
              <span className="about-approach-text mt-1 block text-muted">
                Reliable support. Organized work. Clear communication.
              </span>
            </div>

            <ul className="about-tags mt-8 flex flex-wrap gap-2.5">
              {TAGS.map((t) => (
                <li key={t} className="about-tag">
                  <span className="block rounded-full border border-line bg-white px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:border-blue hover:bg-pale">
                    {t}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Values ── */}
        <div id="values" className="mt-32 lg:mt-40">
          <div className="about-values-head flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="flex items-center text-[11px] font-bold uppercase tracking-[0.15em] text-[#53708f]">
                <span className="mr-2.5 inline-block size-1.5 rounded-full bg-blue" />
                What you can expect
              </p>
              <h2 className="mt-5 text-[clamp(34px,4.1vw,56px)] text-ink">
                <span className="block overflow-hidden pb-[0.08em]">
                  <span className="about-values-line block">The values</span>
                </span>
                <span className="block overflow-hidden pb-[0.08em]">
                  <span className="about-values-line block text-[#467eae]">behind my work.</span>
                </span>
              </h2>
            </div>
            <p className="about-values-sub max-w-[320px] text-[16px] leading-[1.7] text-muted">
              Care for your business. Purpose in the work. Trust in the partnership.
            </p>
          </div>

          <div className="about-values-grid mt-12 grid gap-5 [perspective:1200px] md:grid-cols-3">
            {VALUES.map((v, i) => (
              <article key={v.title} className="about-value [transform-style:preserve-3d]">
                <div className="about-value-tilt group relative h-full overflow-hidden rounded-2xl border border-line bg-white p-7 shadow-[0_20px_50px_-30px_rgba(11,34,60,0.35)] [transform-style:preserve-3d]">
                  <span
                    aria-hidden
                    className="about-value-glow pointer-events-none absolute left-0 top-0 size-56 rounded-full bg-blue/25 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="relative flex items-start justify-between">
                    <span className="about-value-icon grid size-12 place-items-center rounded-xl bg-navy text-blue">
                      <svg
                        viewBox="0 0 24 24"
                        className="size-6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                      >
                        {v.icon}
                      </svg>
                    </span>
                    <span className="font-mono text-xs text-[#9aabbd]">0{i + 1}</span>
                  </div>
                  <h3 className="relative mt-8 text-xl tracking-[-0.03em] text-ink">{v.title}</h3>
                  <p className="relative mt-3 text-[15px] leading-[1.7] text-muted">{v.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

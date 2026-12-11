"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Physics2DPlugin } from "gsap/Physics2DPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(DrawSVGPlugin, Physics2DPlugin, ScrambleTextPlugin, ScrollTrigger, SplitText, useGSAP);

const CALENDLY = "https://calendly.com/ralphraymondgumatay/discovery-call";
const EMAIL = "jacer03171988@gmail.com";
const WHATSAPP = "https://wa.me/639428431788";

const TERMS = [
  "Part-time preferred · Full-time opportunities welcome",
  "Hourly or project-based arrangements",
  "Flexible Monday–Friday scheduling, subject to agreement",
  "Australia focused · US clients welcome",
];

function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M4 16 16 4M4 4h12v12" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/*
 * Animation rule (same as the other sections): an element GSAP moves never also
 * carries a CSS `transition-transform`; hover effects go on an inner element.
 */
export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  // ── Copy email: particle burst (Physics2D) + label scramble ───
  const copyEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
      return;
    }
    setCopied(true);

    const label = btn.querySelector<HTMLElement>(".copy-label");
    if (label) gsap.to(label, { duration: 0.6, scrambleText: { text: "Copied!", chars: "upperCase", speed: 0.6 } });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const burst = btn.querySelector<HTMLElement>(".copy-burst");
    if (burst && !reduce) {
      const colors = ["#79b2ff", "#357cf5", "#95c4ff", "#ffffff"];
      for (let i = 0; i < 26; i++) {
        const dot = document.createElement("span");
        const size = gsap.utils.random(4, 8);
        Object.assign(dot.style, {
          position: "absolute",
          left: "50%",
          top: "50%",
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: i % 3 === 0 ? "2px" : "999px",
          background: colors[i % colors.length],
          pointerEvents: "none",
        });
        burst.appendChild(dot);
        gsap.to(dot, {
          duration: gsap.utils.random(0.9, 1.5),
          physics2D: { velocity: gsap.utils.random(180, 380), angle: gsap.utils.random(-160, -20), gravity: 700 },
          rotate: gsap.utils.random(-360, 360),
          opacity: 0,
          ease: "power1.in",
          onComplete: () => dot.remove(),
        });
      }
    }

    window.setTimeout(() => {
      setCopied(false);
      if (label) gsap.to(label, { duration: 0.6, scrambleText: { text: "Copy email", chars: "lowerCase", speed: 0.6 } });
    }, 2200);
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const replay = "play none none reverse";

        // ── The navy panel opens from a circle as you scroll in ─
        gsap.fromTo(
          ".contact-panel",
          { clipPath: "circle(12% at 50% 45%)" },
          {
            clipPath: "circle(110% at 50% 45%)",
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 15%", scrub: 0.6 },
          },
        );
        gsap.fromTo(
          ".contact-glow",
          { scale: 0.4 },
          {
            scale: 1.2,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );

        // ── Heading: letters flip in like cards (SplitText) ─────
        SplitText.create(".contact-title-a", {
          type: "words,chars",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.chars, {
              rotationY: -100,
              opacity: 0,
              transformOrigin: "0% 50% -20px",
              duration: 0.8,
              stagger: 0.03,
              ease: "power3.out",
              scrollTrigger: { trigger: ".contact-title", start: "top 75%", toggleActions: replay },
            }),
        });

        // ── "what matters." resolves out of scrambled characters ─
        const scrambleEl = root.current?.querySelector<HTMLElement>(".contact-title-b");
        const scrambleText = scrambleEl?.textContent ?? "";
        if (scrambleEl) {
          scrambleEl.textContent = "\u00a0";
          gsap.to(scrambleEl, {
            duration: 1.4,
            scrambleText: { text: scrambleText, chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ", speed: 0.5, revealDelay: 0.3 },
            delay: 0.6,
            scrollTrigger: { trigger: ".contact-title", start: "top 75%", toggleActions: replay },
          });
        }

        // ── Copy + actions rise in ─────────────────────────────
        gsap.from(".contact-reveal", {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          delay: 0.4,
          ease: "power3.out",
          scrollTrigger: { trigger: ".contact-title", start: "top 70%", toggleActions: replay },
        });

        // ── Aside: border draws itself, then the content ──────
        const aside = gsap.timeline({
          scrollTrigger: { trigger: ".contact-aside", start: "top 80%", toggleActions: replay },
        });
        aside
          .from(".contact-aside", { opacity: 0, x: 40, duration: 0.6, ease: "power3.out" })
          .fromTo(".contact-border", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.4, ease: "power2.inOut" }, "<")
          .from(".contact-aside-icon", { scale: 0, rotate: -90, duration: 0.6, ease: "back.out(2)" }, "-=1")
          .from(".contact-aside-title", { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" }, "-=0.8")
          .from(".contact-term", { x: -16, opacity: 0, duration: 0.45, stagger: 0.08, ease: "power2.out" }, "-=0.6")
          .from(".contact-term-dot", { scale: 0, duration: 0.4, stagger: 0.08, ease: "back.out(3)" }, "<")
          .from(".contact-pill", { y: 16, opacity: 0, duration: 0.6, ease: "back.out(1.8)" }, "-=0.2");

        // ── Ambient: glow breathes, pill dot pings ─────────────
        gsap.to(".contact-glow-inner", { opacity: 0.55, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut" });

        // Put the real words back if this branch is torn down
        return () => {
          if (scrambleEl) scrambleEl.textContent = scrambleText;
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="contact" className="relative bg-pale">
      <div className="contact-panel relative overflow-hidden bg-navy py-28 text-white lg:py-40">
        {/* Glow */}
        <div aria-hidden className="contact-glow pointer-events-none absolute left-1/2 top-1/2 -ml-[25rem] -mt-[25rem] size-[50rem]">
          <div className="contact-glow-inner size-full rounded-full bg-[radial-gradient(circle,rgba(53,124,245,0.35),transparent_65%)]" />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(121,178,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(121,178,255,0.06) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 75%)",
          }}
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          {/* ── Left ── */}
          <div>
            <p className="contact-reveal flex items-center text-[11px] font-bold uppercase tracking-[0.15em] text-[#a0bad5]">
              <span className="mr-2.5 inline-block size-1.5 rounded-full bg-blue" />
              Your next step
            </p>

            <h2 className="contact-title mt-6 text-[clamp(40px,5.4vw,76px)] leading-[1.02] tracking-[-0.06em] [perspective:600px]">
              <span className="contact-title-a block">Let’s make room</span>
              <span className="block">
                <span className="contact-title-a">for </span>
                <em className="contact-title-b not-italic text-[#95c4ff]">what matters.</em>
              </span>
            </h2>

            <p className="contact-reveal mt-8 max-w-xl text-[17px] leading-[1.75] text-[#a9bacc]">
              I’m currently prioritizing part-time opportunities while remaining open to suitable full-time arrangements.
              Let’s discuss your business needs, existing processes and the support you need.
            </p>

            <div className="mt-10 flex flex-col gap-4">
              {/* Primary CTA */}
              <div className="contact-reveal">
                <a
                  href={CALENDLY}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center gap-8 overflow-hidden rounded-lg bg-blue px-7 py-4 text-[15px] font-[650] text-navy shadow-[0_14px_50px_-12px_rgba(121,178,255,0.7)]"
                >
                  <span className="absolute inset-0 -translate-x-full bg-white transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:translate-x-0" />
                  <span className="relative">Book a discovery call</span>
                  <span className="relative grid size-8 place-items-center rounded-full bg-navy text-blue transition-transform duration-500 group-hover:rotate-45">
                    <Arrow className="size-3.5" />
                  </span>
                </a>
              </div>

              {/* Email + copy */}
              <div className="contact-reveal flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="group inline-flex items-center gap-3 rounded-lg border border-white/15 px-5 py-3.5 text-[15px] text-white transition-colors hover:border-blue hover:bg-white/[0.04]"
                >
                  <svg viewBox="0 0 24 24" className="size-4 text-blue" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                    <path d="M4 6h16v12H4zM4 7l8 6 8-6" strokeLinejoin="round" />
                  </svg>
                  {EMAIL}
                  <span className="transition-transform duration-500 group-hover:rotate-45">
                    <Arrow className="size-3.5" />
                  </span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={copied ? "Email copied" : "Copy email address"}
                  className={`relative rounded-lg px-4 py-3.5 text-[13px] font-semibold transition-colors ${
                    copied ? "bg-emerald-400/15 text-emerald-300" : "bg-white/[0.06] text-[#d0d9e5] hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span aria-hidden className="copy-burst pointer-events-none absolute inset-0 overflow-visible" />
                  <span className="copy-label relative inline-block min-w-[5.5rem] text-center">Copy email</span>
                </button>
              </div>

              {/* WhatsApp */}
              <div className="contact-reveal">
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Ralph on WhatsApp at +63 942 843 1788"
                  className="group inline-flex items-center gap-3 text-[15px] text-[#d0d9e5] hover:text-white"
                >
                  <span className="grid size-9 place-items-center rounded-full bg-emerald-500/15 text-emerald-300">
                    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z" />
                    </svg>
                  </span>
                  WhatsApp · +63 942 843 1788
                  <span className="transition-transform duration-500 group-hover:rotate-45">
                    <Arrow className="size-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* ── Right: terms card with self-drawing border ── */}
          <aside className="contact-aside relative rounded-3xl bg-white/[0.04] p-8 backdrop-blur-sm sm:p-10">
            <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
              <rect x="0" y="0" width="100%" height="100%" rx="24" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <rect
                className="contact-border"
                x="0"
                y="0"
                width="100%"
                height="100%"
                rx="24"
                fill="none"
                stroke="#79b2ff"
                strokeWidth="1.5"
              />
            </svg>

            <span className="contact-aside-icon grid size-14 place-items-center rounded-2xl bg-blue text-navy">
              <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M7 11.5 10.5 8a2 2 0 0 1 2.8 0l.7.7M3 12l4 4m14-4-4 4m-6.5-1.5 1.5 1.5a1.5 1.5 0 0 0 2.1 0l3.4-3.4a1.5 1.5 0 0 0 0-2.1L13.5 6.5a2 2 0 0 0-2.8 0L9 8.2M3 12l4-4.5h3M21 12l-4-4.5" />
              </svg>
            </span>

            <h3 className="contact-aside-title mt-7 text-[clamp(24px,2.4vw,32px)] tracking-[-0.045em]">
              Flexible support.
              <br />
              <span className="text-[#95c4ff]">A human partnership.</span>
            </h3>

            <ul className="mt-7 space-y-3.5">
              {TERMS.map((t) => (
                <li key={t} className="contact-term flex items-start gap-3 text-[15px] leading-snug text-[#d0d9e5]">
                  <span className="contact-term-dot mt-1.5 size-2 shrink-0 rounded-full bg-blue" />
                  {t}
                </li>
              ))}
            </ul>

            <span className="contact-pill mt-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2.5 text-[13px] text-[#d0d9e5]">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              Hours and scope agreed around your needs
            </span>
          </aside>
        </div>
      </div>
    </section>
  );
}

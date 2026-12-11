"use client";

import { useRef } from "react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin, ScrollTrigger, useGSAP);

// Steps from the original site
const STEPS = [
  {
    tag: "01 — Discover",
    title: "Let’s talk priorities.",
    body: "We discuss the tasks, tools, schedule and kind of support you need.",
    icon: <path d="M4 5h16v10H8l-4 4V5Zm4 4h8m-8 3h5" />,
  },
  {
    tag: "02 — Align",
    title: "Make the work clear.",
    body: "We agree on scope, rates, responsibilities and the handover process.",
    icon: <path d="M5 4h10l4 4v12H5V4Zm10 0v4h4M8.5 13l2 2 4-4.5" />,
  },
  {
    tag: "03 — Support",
    title: "Keep things moving.",
    body: "I work through agreed priorities with practical tracking and regular updates.",
    icon: <path d="M4 19h16M6 15l3.5-3.5 3 3L18 9m0 0h-3.5M18 9v3.5" />,
  },
];

// Wavy path through three nodes at 1/6, 1/2 and 5/6 of the width (viewBox 1100 × 160)
const NODES = [183, 550, 917];
const PATH = "M0,80 C80,80 120,80 183,80 S366,8 550,80 S733,152 917,80 S1040,80 1100,80";

const HEADING = ["A", "clear", "process."];
const HEADING_B = ["From", "the", "start."];

/*
 * Animation rule (same as the other sections): an element GSAP moves never also
 * carries a CSS `transition-transform`; hover effects go on an inner element.
 */
export default function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 1024px)" },
        (ctx) => {
          const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
          if (!motion) return;
          const replay = "play none none reverse";

          // ── Heading words drop and bounce into place ──────────
          gsap.from(".proc-word", {
            y: -90,
            opacity: 0,
            rotate: () => gsap.utils.random(-12, 12),
            duration: 1.1,
            stagger: 0.08,
            ease: "bounce.out",
            scrollTrigger: { trigger: ".proc-head", start: "top 80%", toggleActions: replay },
          });
          gsap.from(".proc-sub", {
            opacity: 0,
            y: 20,
            duration: 0.8,
            delay: 0.4,
            ease: "power3.out",
            scrollTrigger: { trigger: ".proc-head", start: "top 80%", toggleActions: replay },
          });

          const cards = gsap.utils.toArray<HTMLElement>(".proc-card");

          if (desktop) {
            // ── A dot travels the path; steps light up as it arrives ─
            gsap.set(cards, { opacity: 0.35, y: 24 });
            gsap.set(".proc-node-fill", { scale: 0, transformOrigin: "50% 50%" });

            const tl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: { trigger: ".proc-stage", start: "top 72%", end: "bottom 55%", scrub: 0.7 },
            });

            tl.fromTo(".proc-path", { drawSVG: "0%" }, { drawSVG: "100%", duration: 10 }, 0).to(
              ".proc-dot",
              {
                duration: 10,
                motionPath: { path: ".proc-path", align: ".proc-path", alignOrigin: [0.5, 0.5] },
              },
              0,
            );

            NODES.forEach((x, i) => {
              const at = (x / 1100) * 10; // when the dot reaches this node (approx.)
              tl.to(`.proc-node-fill-${i}`, { scale: 1, duration: 0.4, ease: "back.out(3)" }, at)
                .fromTo(
                  `.proc-node-ring-${i}`,
                  { scale: 1, opacity: 0.8, transformOrigin: "50% 50%" },
                  { scale: 2.6, opacity: 0, duration: 1, ease: "power2.out" },
                  at,
                )
                .to(cards[i], { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, at)
                .from(cards[i].querySelector(".proc-icon"), { rotate: -90, scale: 0.5, duration: 0.6, ease: "back.out(2)" }, at + 0.1);
            });
          } else {
            // ── Mobile: rail grows, cards slide in beside it ─────
            gsap.fromTo(
              ".proc-rail-fill",
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: { trigger: ".proc-stage", start: "top 75%", end: "bottom 60%", scrub: true },
              },
            );
            cards.forEach((card) => {
              gsap.from(card, {
                x: 40,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: { trigger: card, start: "top 85%", toggleActions: replay },
              });
            });
          }
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="process" className="relative overflow-x-clip bg-pale py-28 lg:py-36">
      <div className="mx-auto max-w-6xl px-6">
        {/* ── Heading ── */}
        <div className="proc-head flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="flex items-center text-[11px] font-bold uppercase tracking-[0.15em] text-[#53708f]">
              <span className="mr-2.5 inline-block size-1.5 rounded-full bg-blue" />
              05 / Working together
            </p>
            <h2 className="mt-5 text-[clamp(34px,4.1vw,56px)] text-ink">
              <span className="block">
                {HEADING.map((w) => (
                  <span key={w} className="proc-word mr-[0.25em] inline-block">
                    {w}
                  </span>
                ))}
              </span>
              <span className="block text-[#467eae]">
                {HEADING_B.map((w) => (
                  <span key={w} className="proc-word mr-[0.25em] inline-block">
                    {w}
                  </span>
                ))}
              </span>
            </h2>
          </div>
          <p className="proc-sub max-w-[350px] text-[16px] leading-[1.7] text-muted">
            Good support begins with understanding how you work.
          </p>
        </div>

        {/* ── Stage ── */}
        <div className="proc-stage relative mt-14 lg:mt-16">
          {/* Path (desktop) */}
          <svg aria-hidden viewBox="0 0 1100 160" className="hidden w-full overflow-visible lg:block">
            <path d={PATH} fill="none" stroke="#dbe4ee" strokeWidth="2" strokeDasharray="6 8" />
            <path className="proc-path" d={PATH} fill="none" stroke="#357cf5" strokeWidth="2.5" strokeLinecap="round" />
            {NODES.map((x, i) => (
              <g key={x}>
                <circle className={`proc-node-ring-${i}`} cx={x} cy={80} r="14" fill="none" stroke="#357cf5" strokeWidth="2" opacity="0" />
                <circle cx={x} cy={80} r="14" fill="#fff" stroke="#bcd3ee" strokeWidth="2" />
                <circle className={`proc-node-fill proc-node-fill-${i}`} cx={x} cy={80} r="9" fill="#357cf5" />
              </g>
            ))}
            {/* Rests at the end of the path when motion is off; GSAP moves it along the path otherwise */}
            <g className="proc-dot" transform="translate(1100 80)">
              <circle r="16" fill="#79b2ff" opacity="0.25" />
              <circle r="7" fill="#07172d" stroke="#79b2ff" strokeWidth="3" />
            </g>
          </svg>

          {/* Rail (mobile) */}
          <span aria-hidden className="absolute bottom-0 left-[19px] top-0 w-px bg-line lg:hidden" />
          <span aria-hidden className="proc-rail-fill absolute bottom-0 left-[19px] top-0 w-px origin-top bg-bright lg:hidden" />

          <ol className="relative grid gap-6 pl-12 lg:-mt-4 lg:grid-cols-3 lg:gap-0 lg:pl-0">
            {STEPS.map((s) => (
              <li key={s.tag} className="proc-card lg:px-4">
                <div className="group h-full rounded-3xl border border-line bg-white p-7 shadow-[0_24px_60px_-40px_rgba(11,34,60,0.45)] transition-colors duration-300 hover:border-blue">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-bright">{s.tag}</span>
                    <span className="proc-icon grid size-11 place-items-center rounded-xl bg-navy text-blue">
                      <svg
                        viewBox="0 0 24 24"
                        className="size-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                      >
                        {s.icon}
                      </svg>
                    </span>
                  </div>
                  <h3 className="mt-8 text-[24px] tracking-[-0.04em] text-ink">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

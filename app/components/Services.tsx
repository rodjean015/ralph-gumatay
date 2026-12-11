"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Theme = {
  card: string;
  title: string;
  body: string;
  item: string;
  num: string;
  icon: string;
  check: string;
  cta: string;
  divider: string;
};

const THEMES: Theme[] = [
  {
    card: "bg-navy border-white/10",
    title: "text-white",
    body: "text-[#a9bacc]",
    item: "text-[#d0d9e5]",
    num: "text-white/[0.06]",
    icon: "bg-blue text-navy",
    check: "bg-blue/15 text-blue",
    cta: "bg-blue text-navy hover:bg-[#b0d1ff]",
    divider: "border-white/10",
  },
  {
    card: "bg-white border-line",
    title: "text-ink",
    body: "text-muted",
    item: "text-ink/80",
    num: "text-ink/[0.05]",
    icon: "bg-navy text-blue",
    check: "bg-pale text-bright",
    cta: "bg-navy text-white hover:bg-bright",
    divider: "border-line",
  },
  {
    card: "bg-bright border-white/20",
    title: "text-white",
    body: "text-white/75",
    item: "text-white/90",
    num: "text-white/[0.09]",
    icon: "bg-white text-bright",
    check: "bg-white/20 text-white",
    cta: "bg-white text-bright hover:bg-navy hover:text-white",
    divider: "border-white/20",
  },
];

const SERVICES = [
  {
    title: ["Lead Generation &", "Contact Enrichment"],
    blurb: "Organized prospect information for your next step.",
    items: [
      "B2B and B2C prospect research",
      "Business and decision-maker identification",
      "Contact names, job titles and LinkedIn research",
      "Business email and phone research",
      "Email verification and company enrichment",
      "Prospect lists, cold email outreach and tracking",
    ],
    cta: "Let’s talk research",
    icon: <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm9 2-4-4M8 11h6m-3-3v6" />,
  },
  {
    title: ["Administrative", "Virtual Assistance"],
    blurb: "A little more order in your day-to-day operations.",
    items: [
      "Email and inbox management",
      "Calendar and appointment coordination",
      "Data entry and spreadsheet organization",
      "Online research and document preparation",
      "Reporting and data organization",
      "Customer enquiries, tasks and follow-ups",
    ],
    cta: "Let’s talk admin",
    icon: <path d="M9 4h6m-6 0a1 1 0 0 0-1 1v1h8V5a1 1 0 0 0-1-1M9 4H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2M9 12l2 2 4-4" />,
  },
  {
    title: ["Social Media", "Management"],
    blurb: "Keep your brand visible while you focus on clients.",
    items: [
      "Instagram, LinkedIn and Facebook content",
      "Canva graphics and caption preparation",
      "Content calendars",
      "Post scheduling and publishing",
      "Comments, messages and community engagement",
      "Basic content performance reporting",
    ],
    cta: "Let’s talk content",
    icon: <path d="M4 10v4a1 1 0 0 0 1 1h2l5 4V5L7 9H5a1 1 0 0 0-1 1Zm12-1.5a4 4 0 0 1 0 7M18.5 6a7.5 7.5 0 0 1 0 12" />,
  },
];

function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M4 16 16 4M4 4h12v12" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/*
 * Animation rule (same as Hero/About): an element GSAP moves never also carries a
 * CSS `transition-transform`; hover effects go on an inner element.
 *
 * Desktop: the card stage pins and each card slides up over the previous one,
 * which shrinks back and dims (scrubbed to scroll). Mobile: cards stack normally
 * and reveal one by one.
 */
export default function Services() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 1024px)",
        },
        (ctx) => {
          const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
          if (!motion) return;

          const cards = gsap.utils.toArray<HTMLElement>(".svc-card");
          const checksOf = (card: HTMLElement) => card.querySelectorAll<SVGPathElement>(".svc-check path");
          const itemsOf = (card: HTMLElement) => card.querySelectorAll<HTMLElement>(".svc-item");

          // Ticks start undrawn
          gsap.set(".svc-check path", { strokeDashoffset: 1 });

          // ── Heading: strike "off your list." like a finished to-do ─
          const head = gsap.timeline({
            scrollTrigger: { trigger: ".svc-head", start: "top 78%", toggleActions: "play none none reverse" },
          });
          head
            .from(".svc-eyebrow", { opacity: 0, x: -20, duration: 0.6, ease: "power3.out" })
            .from(".svc-title-a", { opacity: 0, y: 30, duration: 0.8, ease: "power3.out" }, "<0.1")
            .from(".svc-title-b", { opacity: 0, y: 30, duration: 0.8, ease: "power3.out" }, "<0.12")
            .fromTo(
              ".svc-strike",
              { scaleX: 0 },
              { scaleX: 1, duration: 0.7, ease: "power2.inOut" },
              "-=0.2",
            )
            .from(".svc-done", { scale: 0, rotate: -120, duration: 0.6, ease: "back.out(2.4)" }, "-=0.15")
            .from(".svc-intro", { opacity: 0, y: 20, duration: 0.7, ease: "power3.out" }, "<");

          if (desktop) {
            // ── Pinned stacking cards ─────────────────────────────
            gsap.set(cards.slice(1), { yPercent: 115 });

            // First card's content plays as the stage arrives
            gsap
              .timeline({
                scrollTrigger: { trigger: ".svc-stage", start: "top 75%", toggleActions: "play none none reverse" },
              })
              // clipPath + opacity only: the pinned timeline below owns this card's y/scale
              .fromTo(
                cards[0],
                { clipPath: "inset(40% 0% 0% 0% round 24px)", opacity: 0 },
                { clipPath: "inset(0% 0% 0% 0% round 24px)", opacity: 1, duration: 1, ease: "power3.out" },
              )
              .from(itemsOf(cards[0]), { x: 24, opacity: 0, duration: 0.5, stagger: 0.06, ease: "power2.out" }, "-=0.4")
              .to(checksOf(cards[0]), { strokeDashoffset: 0, duration: 0.4, stagger: 0.06, ease: "power2.out" }, "<0.15");

            const counter = root.current?.querySelector<HTMLElement>(".svc-counter");
            const tl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: ".svc-stage",
                start: "center center",
                end: `+=${(cards.length - 1) * 110}%`,
                pin: true,
                scrub: 0.8,
                snap: { snapTo: "labels", duration: { min: 0.2, max: 0.6 }, ease: "power2.inOut" },
                onUpdate: (self) => {
                  if (!counter) return;
                  const idx = Math.min(cards.length - 1, Math.round(self.progress * (cards.length - 1)));
                  counter.textContent = String(idx + 1).padStart(2, "0");
                },
              },
            });

            tl.addLabel("card-0");
            cards.forEach((card, i) => {
              if (i === 0) return;
              const at = `step-${i}`;
              tl.addLabel(at)
                .to(card, { yPercent: 0, duration: 1, ease: "power2.out" }, at)
                // Every earlier card recedes a little further
                .to(
                  cards.slice(0, i),
                  {
                    scale: (j: number) => 1 - (i - j) * 0.05,
                    y: (j: number) => -(i - j) * 28,
                    duration: 1,
                    ease: "power2.out",
                  },
                  at,
                )
                .to(cards[i - 1].querySelector(".svc-shade"), { opacity: 0.55, duration: 1 }, at)
                .from(itemsOf(card), { x: 24, opacity: 0, duration: 0.35, stagger: 0.06 }, `${at}+=0.55`)
                .to(checksOf(card), { strokeDashoffset: 0, duration: 0.3, stagger: 0.06 }, `${at}+=0.6`)
                .to(`.svc-progress-fill-${i}`, { scaleY: 1, duration: 1 }, at)
                .addLabel(`card-${i}`);
            });
            // A short hold on the last card before unpinning
            tl.to({}, { duration: 0.3 });
          } else {
            // ── Mobile: each card rises with a clip reveal ────────
            cards.forEach((card) => {
              gsap
                .timeline({
                  scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none reverse" },
                })
                .fromTo(
                  card,
                  { clipPath: "inset(30% 0% 0% 0% round 24px)", y: 60, opacity: 0 },
                  { clipPath: "inset(0% 0% 0% 0% round 24px)", y: 0, opacity: 1, duration: 1, ease: "power3.out" },
                )
                .from(itemsOf(card), { x: 20, opacity: 0, duration: 0.45, stagger: 0.05, ease: "power2.out" }, "-=0.5")
                .to(checksOf(card), { strokeDashoffset: 0, duration: 0.35, stagger: 0.05 }, "<0.1");
            });
          }

          // ── Icon bob on hover (inner element, not GSAP-scrolled) ─
          const cleanups: (() => void)[] = [];
          cards.forEach((card) => {
            const icon = card.querySelector<HTMLElement>(".svc-icon");
            if (!icon) return;
            const enter = () =>
              gsap.fromTo(icon, { rotate: 0 }, { rotate: 360, duration: 0.8, ease: "power3.inOut", overwrite: true });
            card.addEventListener("mouseenter", enter);
            cleanups.push(() => card.removeEventListener("mouseenter", enter));
          });
          return () => cleanups.forEach((fn) => fn());
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="services" className="relative bg-pale py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* ── Heading ── */}
        <div className="svc-head flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="svc-eyebrow flex items-center text-[11px] font-bold uppercase tracking-[0.15em] text-[#53708f]">
              <span className="mr-2.5 inline-block size-1.5 rounded-full bg-blue" />
              02 / How I can help
            </p>
            <h2 className="mt-5 text-[clamp(34px,4.1vw,56px)] text-ink">
              <span className="svc-title-a block">Consider it</span>
              <span className="svc-title-b relative inline-flex items-center gap-4 text-[#467eae]">
                <span className="relative">
                  off your list.
                  <span
                    aria-hidden
                    className="svc-strike absolute left-0 right-0 top-[55%] h-[0.07em] origin-left rounded-full bg-bright"
                  />
                </span>
                <span
                  aria-hidden
                  className="svc-done grid size-[0.85em] place-items-center rounded-full bg-bright text-white"
                >
                  <svg viewBox="0 0 16 16" className="size-[55%]" fill="none" stroke="currentColor" strokeWidth="2.4">
                    <path d="M3.5 8.5 6.5 11.5 12.5 5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </span>
            </h2>
          </div>
          <p className="svc-intro max-w-[350px] text-[16px] leading-[1.7] text-muted">
            Practical support for the work that keeps your business moving. Choose the help you need; we’ll shape the
            scope together.
          </p>
        </div>

        {/* ── Card stage ── */}
        <div className="svc-stage relative mt-14 lg:h-[500px]">
          {/* Progress rail (desktop) */}
          <div aria-hidden className="absolute -left-10 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex">
            <span className="svc-counter font-mono text-[11px] text-ink">01</span>
            {SERVICES.map((_, i) => (
              <span key={i} className="relative h-10 w-[2px] overflow-hidden rounded-full bg-line">
                <span
                  className={`svc-progress-fill-${i} absolute inset-0 origin-top bg-bright`}
                  style={{ transform: i === 0 ? "scaleY(1)" : "scaleY(0)" }}
                />
              </span>
            ))}
            <span className="font-mono text-[11px] text-[#9aabbd]">0{SERVICES.length}</span>
          </div>

          <div className="grid gap-6 lg:block">
            {SERVICES.map((s, i) => {
              const t = THEMES[i % THEMES.length];
              return (
                <article
                  key={s.cta}
                  className={`svc-card relative overflow-hidden rounded-3xl border shadow-[0_30px_80px_-40px_rgba(11,34,60,0.55)] lg:absolute lg:inset-0 lg:origin-top ${t.card}`}
                  style={{ zIndex: i + 1 }}
                >
                  {/* Dimming overlay when a newer card stacks on top */}
                  <span aria-hidden className="svc-shade pointer-events-none absolute inset-0 z-10 bg-navy opacity-0" />

                  <span
                    aria-hidden
                    className={`pointer-events-none absolute -bottom-10 right-4 select-none font-display text-[200px] font-[750] leading-none tracking-[-0.08em] ${t.num}`}
                  >
                    0{i + 1}
                  </span>

                  <div className="relative grid h-full gap-10 p-8 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:p-12">
                    <div className="flex flex-col">
                      <div className="flex items-center justify-between">
                        <span className={`svc-icon grid size-14 place-items-center rounded-2xl ${t.icon}`}>
                          <svg
                            viewBox="0 0 24 24"
                            className="size-7"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden
                          >
                            {s.icon}
                          </svg>
                        </span>
                        <span className={`font-mono text-xs ${t.body}`}>0{i + 1} / 0{SERVICES.length}</span>
                      </div>

                      <h3 className={`mt-8 text-[clamp(26px,2.6vw,36px)] tracking-[-0.045em] ${t.title}`}>
                        {s.title[0]}
                        <br />
                        {s.title[1]}
                      </h3>
                      <p className={`mt-4 max-w-sm text-[16px] leading-[1.7] ${t.body}`}>{s.blurb}</p>

                      <a
                        href="#contact"
                        className={`group mt-8 inline-flex w-fit items-center gap-6 rounded-lg px-5 py-3.5 text-sm font-[650] transition-colors duration-300 lg:mt-auto ${t.cta}`}
                      >
                        {s.cta}
                        <span className="transition-transform duration-500 group-hover:rotate-45">
                          <Arrow className="size-3.5" />
                        </span>
                      </a>
                    </div>

                    <ul className={`self-center border-t pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0 ${t.divider}`}>
                      {s.items.map((item) => (
                        <li key={item} className={`svc-item flex items-start gap-3.5 py-2.5 text-[15px] ${t.item}`}>
                          <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${t.check}`}>
                            <svg viewBox="0 0 16 16" className="svc-check size-3" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
                              <path
                                d="M3.5 8.5 6.5 11.5 12.5 5"
                                pathLength={1}
                                strokeDasharray={1}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

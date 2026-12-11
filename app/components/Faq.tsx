"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, TextPlugin, useGSAP);

// Questions and answers from the original site
const FAQS = [
  {
    q: "Can you work full-time?",
    a: "Yes. I’m currently prioritizing part-time opportunities while remaining open to suitable full-time arrangements, hourly support and scoped projects. We’ll agree on capacity, priorities and responsibilities around your needs.",
  },
  {
    q: "Which time zones do you support?",
    a: "Australia is my primary market, and US clients are welcome too. I offer flexible Monday–Friday scheduling, with working hours and time-zone coverage agreed for each role.",
  },
  {
    q: "What if our business uses a different tool?",
    a: "The tools here are a selection of my toolkit. I adapt to client-specific CRMs and processes and learn new systems as needed. We can discuss onboarding during our discovery call.",
  },
  {
    q: "What happens on a discovery call?",
    a: "We talk through your tasks, current process, tools, preferred schedule, scope and rates. From there, we agree on responsibilities and the next steps before work begins.",
  },
  {
    q: "How do you handle confidential information?",
    a: "I keep client information confidential, work within agreed access permissions and follow client-approved processes. AI-assisted tasks are used only within approved workflows.",
  },
];

const CALENDLY = "https://calendly.com/ralphraymondgumatay/discovery-call";

/*
 * Animation rule (same as the other sections): an element GSAP moves never also
 * carries a CSS `transition-transform`; hover effects go on an inner element.
 *
 * Accordion: React owns which item is open (for aria); GSAP owns panel heights,
 * the +/− icon and the typed-in answer.
 */
export default function Faq() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(0);

  const animateItem = (i: number, opening: boolean) => {
    const item = root.current?.querySelector<HTMLElement>(`[data-faq="${i}"]`);
    if (!item) return;
    const panel = item.querySelector<HTMLElement>(".faq-panel");
    const answer = item.querySelector<HTMLElement>(".faq-answer");
    const bar = item.querySelector<HTMLElement>(".faq-icon-v");
    const num = item.querySelector<HTMLElement>(".faq-num");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const d = reduce ? 0 : 1;

    gsap.to(panel, { height: opening ? "auto" : 0, duration: 0.55 * d, ease: "power3.inOut" });
    gsap.to(bar, { rotate: opening ? 90 : 0, scaleY: opening ? 0 : 1, duration: 0.4 * d, ease: "power2.inOut" });
    gsap.to(num, { color: opening ? "#357cf5" : "#9aabbd", scale: opening ? 1.15 : 1, duration: 0.4 * d });

    if (opening && answer && !reduce) {
      // Type the answer in, word by word
      answer.textContent = "";
      gsap.to(answer, {
        text: { value: FAQS[i].a, delimiter: " " },
        duration: Math.min(1.6, FAQS[i].a.split(" ").length * 0.035),
        ease: "none",
        delay: 0.15,
        overwrite: true,
      });
    } else if (answer) {
      gsap.killTweensOf(answer);
      answer.textContent = FAQS[i].a;
    }
  };

  const toggle = (i: number) => {
    const next = open === i ? null : i;
    if (open !== null) animateItem(open, false);
    if (next !== null) animateItem(next, true);
    setOpen(next);
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const replay = "play none none reverse";

        // ── Giant "?" turns and floats with scroll ─────────────
        gsap.fromTo(
          ".faq-mark",
          { rotate: -25, yPercent: 20 },
          {
            rotate: 20,
            yPercent: -20,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );

        // ── Heading: diagonal wipe reveal ──────────────────────
        gsap.fromTo(
          ".faq-title",
          { clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)" },
          {
            clipPath: "polygon(0% 0%, 120% 0%, 100% 100%, 0% 100%)",
            duration: 1.2,
            ease: "power3.inOut",
            scrollTrigger: { trigger: ".faq-head", start: "top 78%", toggleActions: replay },
          },
        );
        gsap.from(".faq-head-fade", {
          opacity: 0,
          y: 20,
          duration: 0.8,
          stagger: 0.1,
          delay: 0.3,
          ease: "power3.out",
          scrollTrigger: { trigger: ".faq-head", start: "top 78%", toggleActions: replay },
        });

        // ── Questions unfold like venetian blinds ──────────────
        gsap.from(".faq-item", {
          rotateX: -90,
          opacity: 0,
          transformOrigin: "50% 0%",
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: ".faq-list", start: "top 80%", toggleActions: replay },
        });

        // ── Help card: soft bounce in, arrow nudges forever ────
        gsap.from(".faq-help", {
          scale: 0.9,
          opacity: 0,
          duration: 0.9,
          ease: "elastic.out(1, 0.6)",
          scrollTrigger: { trigger: ".faq-help", start: "top 90%", toggleActions: replay },
        });
        gsap.to(".faq-help-arrow", { x: 4, y: -4, duration: 0.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="questions" className="relative overflow-x-clip bg-background py-28 lg:py-36">
      <span
        aria-hidden
        className="faq-mark pointer-events-none absolute -left-10 top-16 select-none font-display text-[clamp(220px,30vw,420px)] font-[750] leading-none text-transparent"
        style={{ WebkitTextStroke: "1.5px #dbe4ee" }}
      >
        ?
      </span>

      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        {/* ── Left ── */}
        <div className="faq-head lg:sticky lg:top-28 lg:self-start">
          <p className="faq-head-fade flex items-center text-[11px] font-bold uppercase tracking-[0.15em] text-[#53708f]">
            <span className="mr-2.5 inline-block size-1.5 rounded-full bg-blue" />
            Before we connect
          </p>
          <h2 className="faq-title mt-5 text-[clamp(34px,4.1vw,56px)] text-ink">
            A few useful
            <br />
            <span className="text-[#467eae]">things to know.</span>
          </h2>
          <p className="faq-head-fade mt-6 max-w-sm text-[16px] leading-[1.7] text-muted">
            Let’s find an arrangement that fits the work.
          </p>

          <a
            href={CALENDLY}
            target="_blank"
            rel="noopener noreferrer"
            className="faq-help group mt-10 flex max-w-sm items-center justify-between gap-6 rounded-2xl bg-navy p-6 text-white"
          >
            <span>
              <span className="block text-[13px] text-[#a0bad5]">Still have a question?</span>
              <span className="mt-1 block font-display text-lg font-[650] tracking-[-0.03em]">Ask it on a discovery call</span>
            </span>
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-blue text-navy transition-colors group-hover:bg-white">
              <svg viewBox="0 0 20 20" className="faq-help-arrow size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M4 16 16 4M4 4h12v12" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </div>

        {/* ── Accordion ── */}
        <ul className="faq-list [perspective:1200px]">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} data-faq={i} className="faq-item border-b border-line first:border-t">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => toggle(i)}
                    className="group flex w-full items-center gap-5 py-6 text-left"
                  >
                    <span className="faq-num w-7 shrink-0 font-mono text-xs" style={{ color: i === 0 ? "#357cf5" : "#9aabbd" }}>
                      0{i + 1}
                    </span>
                    <span
                      className={`flex-1 font-display text-[clamp(18px,1.8vw,22px)] font-[650] tracking-[-0.03em] transition-colors duration-300 ${
                        isOpen ? "text-ink" : "text-ink/75 group-hover:text-ink"
                      }`}
                    >
                      {f.q}
                    </span>
                    <span
                      className={`relative grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                        isOpen ? "border-bright bg-bright text-white" : "border-line text-ink group-hover:border-blue"
                      }`}
                    >
                      <span className="absolute h-[2px] w-3.5 rounded bg-current" />
                      <span
                        className="faq-icon-v absolute h-3.5 w-[2px] rounded bg-current"
                        style={i === 0 ? { transform: "rotate(90deg) scaleY(0)" } : undefined}
                      />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className="faq-panel overflow-hidden"
                  style={{ height: i === 0 ? "auto" : 0 }}
                >
                  <p className="faq-answer max-w-2xl pb-7 pl-12 pr-14 text-[16px] leading-[1.75] text-muted">{f.a}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

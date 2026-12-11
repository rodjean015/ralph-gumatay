"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// ── Content (from the original site) ─────────────────────────────
const CASE_STATS = [
  { value: "3,885", suffix: "", label: "Personally reviewed business leads" },
  { value: "3,706", suffix: "", label: "Leads with email addresses" },
  { value: "95.4", suffix: "%", label: "Approximate email coverage" },
];

const CASE_WORK = [
  "Researched businesses against target industries and locations.",
  "Identified relevant companies and potential decision-makers.",
  "Collected websites, names, job titles, emails and phone numbers.",
  "Organized business addresses and service areas.",
  "Reviewed information, identified duplicates and prepared spreadsheet summaries.",
  "Supported prospecting and cold email outreach.",
];

const RESEARCH_STEPS = [
  "Define industries & locations",
  "Research companies & contacts",
  "Review records & duplicates",
  "Organize the prospect database",
];

const CAMPAIGN = [
  { value: "2,370", label: "Campaign sends" },
  { value: "678", label: "Engaged" },
  { value: "38", label: "Recorded leads" },
  { value: "132", label: "Bounces" },
];

const PROJECTS = [
  {
    name: "Expert Business Valuations",
    platform: "Facebook · Professional services",
    image: { src: "/images/expert-business-valuations.webp", w: 974, h: 673 },
    items: [
      "Business valuation educational posts",
      "Industry insights and market updates",
      "Promotional and M&A content",
      "Client testimonial graphics",
    ],
  },
  {
    name: "Jason McCall – SMSF Property Strategist",
    platform: "Instagram · Real estate investment",
    image: { src: "/images/jason-mccall-smsf.webp", w: 720, h: 1416 },
    items: [
      "Property investment educational content",
      "Personal branding",
      "Promotional graphics",
      "Video content and Instagram publishing",
    ],
  },
  {
    name: "Linray Finance and Mortgages",
    platform: "Instagram · Finance & mortgage",
    image: { src: "/images/linray-finance.webp", w: 720, h: 1387 },
    items: [
      "Home loan educational posts",
      "Asset finance content",
      "Construction loan promotions",
      "Interest rate updates and financial graphics",
    ],
  },
];

const REPORTS = [
  { name: "Foundational Marketing Hub", desc: "Lead database organization and summary reporting" },
  { name: "Leads Analysis", desc: "Lead data analysis and visualization" },
  { name: "SVF Status Summary", desc: "Operational reporting" },
  { name: "Sample Shop Sales Report", desc: "Sales reporting and pivot tables" },
  { name: "Excel Dashboards", desc: "Spreadsheet presentation and reporting" },
];

const CRM = [
  "Contact imports and contact information updates",
  "Basic CRM record organization",
  "Lead information updates",
  "Basic reporting and data review",
  "Administrative support in existing CRM systems",
];

const DRIVE_REPORTS = "https://drive.google.com/drive/folders/1powZUzXUKuYKKqmpDfc1fYcTtNly54v_?usp=sharing";
const DRIVE_DESIGN = "https://drive.google.com/drive/folders/1BFvI8QbyesuDDsrEUZO2XQBFswLyVFbU?usp=sharing";

// ── Small pieces ─────────────────────────────────────────────────
function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M4 16 16 4M4 4h12v12" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`flex items-center text-[11px] font-bold uppercase tracking-[0.15em] ${
        light ? "text-[#a0bad5]" : "text-[#53708f]"
      }`}
    >
      <span className="mr-2.5 inline-block size-1.5 rounded-full bg-blue" />
      {children}
    </p>
  );
}

/** Characters wrapped per word so lines never break mid-word. */
function Chars({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span aria-label={text} role="text" className={className}>
      {text.split(" ").map((word, wi, arr) => (
        <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
          {word.split("").map((c, ci) => (
            <span key={ci} className="work-char inline-block">
              {c}
            </span>
          ))}
          {wi < arr.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

/**
 * Odometer digits: each digit is a 0–9 column that rolls into place.
 * The final value is set inline so it is correct with JS or motion off.
 */
function Odometer({ value }: { value: string }) {
  return (
    <span aria-label={value} role="text" className="inline-flex">
      {value.split("").map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} aria-hidden className="relative inline-block h-[1.1em] overflow-hidden leading-[1.1em]">
            <span
              className="odo-col flex flex-col"
              data-digit={ch}
              style={{ transform: `translateY(-${Number(ch) * 10}%)` }}
            >
              {Array.from({ length: 10 }, (_, d) => (
                <span key={d} className="block h-[1.1em]">
                  {d}
                </span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i} aria-hidden className="inline-block leading-[1.1em]">
            {ch}
          </span>
        ),
      )}
    </span>
  );
}

/*
 * Animation rule (same as the other sections): an element GSAP moves never also
 * carries a CSS `transition-transform`; hover effects go on an inner element.
 */
export default function Work() {
  const root = useRef<HTMLElement>(null);
  const [campaignOpen, setCampaignOpen] = useState(false);

  const toggleCampaign = () => {
    const panel = document.getElementById("campaign-panel");
    if (!panel) return;
    const opening = !campaignOpen;
    setCampaignOpen(opening);
    gsap.to(panel, { height: opening ? "auto" : 0, opacity: opening ? 1 : 0, duration: 0.6, ease: "power3.inOut" });
    if (opening) {
      gsap.from(panel.querySelectorAll(".campaign-stat"), {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        delay: 0.15,
        ease: "power3.out",
      });
    }
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 1024px)" },
        (ctx) => {
          const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
          if (!motion) return;
          const replay = "play none none reverse";

          // ── Heading: letters land in random order ─────────────
          gsap.from(".work-head .work-char", {
            yPercent: 120,
            rotate: () => gsap.utils.random(-25, 25),
            opacity: 0,
            duration: 0.9,
            ease: "back.out(1.6)",
            stagger: { each: 0.025, from: "random" },
            scrollTrigger: { trigger: ".work-head", start: "top 80%", toggleActions: replay },
          });
          gsap.from(".work-head-sub", {
            opacity: 0,
            y: 20,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: ".work-head", start: "top 75%", toggleActions: replay },
          });

          // ── Case study card: zooms out of a rounded window (scrubbed) ─
          gsap.fromTo(
            ".work-case",
            { scale: 0.9, borderRadius: "64px" },
            {
              scale: 1,
              borderRadius: "28px",
              ease: "none",
              scrollTrigger: { trigger: ".work-case", start: "top bottom", end: "top 30%", scrub: true },
            },
          );
          gsap.from(".work-case-intro > *", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: ".work-case", start: "top 65%", toggleActions: replay },
          });

          // ── Odometer stats roll into place ───────────────────
          const cols = gsap.utils.toArray<HTMLElement>(".work-case .odo-col");
          gsap.set(cols, { y: 0, yPercent: 0 });
          gsap.to(cols, {
            yPercent: (_i: number, el: HTMLElement) => -10 * Number(el.dataset.digit),
            duration: 2,
            ease: "power4.out",
            stagger: 0.04,
            scrollTrigger: { trigger: ".work-stats", start: "top 80%", toggleActions: replay },
          });
          gsap.from(".work-stat-label", {
            opacity: 0,
            y: 10,
            duration: 0.6,
            stagger: 0.12,
            delay: 0.4,
            scrollTrigger: { trigger: ".work-stats", start: "top 80%", toggleActions: replay },
          });

          // ── "The work" list: each line unmasks left to right ──
          gsap.fromTo(
            ".work-task",
            { clipPath: "inset(0% 100% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.8,
              stagger: 0.09,
              ease: "power2.inOut",
              scrollTrigger: { trigger: ".work-tasks", start: "top 80%", toggleActions: replay },
            },
          );

          // ── Research steps: progress line scrubs down, steps light up ─
          const steps = gsap.utils.toArray<HTMLElement>(".work-step");
          const stepTl = gsap.timeline({
            scrollTrigger: { trigger: ".work-steps", start: "top 75%", end: "bottom 45%", scrub: 0.6 },
          });
          stepTl.fromTo(".work-steps-fill", { scaleY: 0 }, { scaleY: 1, ease: "none", duration: steps.length }, 0);
          steps.forEach((step, i) => {
            stepTl
              .to(step.querySelector(".work-step-dot"), { backgroundColor: "#357cf5", color: "#fff", scale: 1.1, duration: 0.3 }, i + 0.1)
              .fromTo(step.querySelector(".work-step-text"), { opacity: 0.35, x: -6 }, { opacity: 1, x: 0, duration: 0.4 }, i + 0.1);
          });

          // ── Social projects ───────────────────────────────────
          gsap.from(".work-social-head > *", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: ".work-social-head", start: "top 80%", toggleActions: replay },
          });

          if (desktop) {
            // Pinned horizontal scroll; cards lean with scroll velocity
            const wrap = root.current?.querySelector<HTMLElement>(".work-hwrap");
            const track = root.current?.querySelector<HTMLElement>(".work-track");
            if (wrap && track) {
              const distance = () => track.scrollWidth - wrap.clientWidth;
              const skewSetter = gsap.quickSetter(".work-proj", "skewX", "deg");
              const proxy = { skew: 0 };
              const clamp = gsap.utils.clamp(-7, 7);

              const horizontal = gsap.to(track, {
                x: () => -distance(),
                ease: "none",
                scrollTrigger: {
                  trigger: wrap,
                  start: "center center",
                  end: () => `+=${distance()}`,
                  pin: true,
                  scrub: 0.6,
                  invalidateOnRefresh: true,
                  onUpdate: (self) => {
                    const skew = clamp(self.getVelocity() / -350);
                    if (Math.abs(skew) > Math.abs(proxy.skew)) {
                      proxy.skew = skew;
                      gsap.to(proxy, {
                        skew: 0,
                        duration: 0.8,
                        ease: "power3",
                        overwrite: true,
                        onUpdate: () => skewSetter(proxy.skew),
                      });
                    }
                  },
                },
              });

              // Screenshots drift inside their frames as they travel
              gsap.utils.toArray<HTMLElement>(".work-proj-img").forEach((img) => {
                gsap.fromTo(
                  img,
                  { xPercent: -8 },
                  {
                    xPercent: 8,
                    ease: "none",
                    scrollTrigger: {
                      trigger: img,
                      containerAnimation: horizontal,
                      start: "left right",
                      end: "right left",
                      scrub: true,
                    },
                  },
                );
              });
            }
          } else {
            gsap.utils.toArray<HTMLElement>(".work-proj, .work-scope").forEach((card) => {
              gsap.from(card, {
                y: 60,
                opacity: 0,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: { trigger: card, start: "top 88%", toggleActions: replay },
              });
            });
          }

          // ── Reporting rows: divider draws, then text slides in ─
          gsap.from(".work-report-head > *", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: ".work-report-head", start: "top 80%", toggleActions: replay },
          });
          gsap.utils.toArray<HTMLElement>(".work-report").forEach((row, i) => {
            gsap
              .timeline({
                scrollTrigger: { trigger: row, start: "top 92%", toggleActions: replay },
                delay: i * 0.05,
              })
              .fromTo(row.querySelector(".work-report-line"), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "power3.inOut" })
              .from(row.querySelectorAll(".work-report-cell"), { yPercent: 100, opacity: 0, duration: 0.6, stagger: 0.06, ease: "power3.out" }, "-=0.5");
          });
          gsap.from(".work-report-cta", {
            y: 20,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: ".work-report-ctas", start: "top 92%", toggleActions: replay },
          });

          // ── CRM: a scan line sweeps the panel, items follow ───
          gsap
            .timeline({ scrollTrigger: { trigger: ".work-crm", start: "top 75%", toggleActions: replay } })
            .from(".work-crm", { opacity: 0, y: 50, duration: 0.8, ease: "power3.out" })
            .fromTo(".work-crm-scan", { yPercent: -100, opacity: 1 }, { yPercent: 1100, duration: 1.4, ease: "power2.inOut" }, "-=0.3")
            .to(".work-crm-scan", { opacity: 0, duration: 0.2 })
            .from(".work-crm-item", { x: 30, opacity: 0, duration: 0.5, stagger: 0.08, ease: "power3.out" }, "-=1.2");
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" className="relative bg-background py-28 lg:py-36">
      <div className="mx-auto max-w-6xl px-6">
        {/* ── Heading ── */}
        <div className="work-head flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow>03 / Selected work</Eyebrow>
            <h2 className="mt-5 text-[clamp(34px,4.1vw,56px)] text-ink">
              <Chars text="Careful research." className="block" />
              <Chars text="Practical support." className="block text-[#467eae]" />
            </h2>
          </div>
          <p className="work-head-sub max-w-[350px] text-[16px] leading-[1.7] text-muted">
            A closer look at my lead generation, social media and reporting work.
          </p>
        </div>

        {/* ── Case study ── */}
        <article
          id="lead-generation"
          className="work-case relative mt-14 origin-top overflow-hidden rounded-[28px] bg-navy p-8 text-white sm:p-12"
        >
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-bright/25 blur-[100px]" />

          <div className="work-case-intro relative max-w-3xl">
            <span className="inline-block rounded-full border border-blue/40 bg-blue/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-blue">
              Personally completed work
            </span>
            <h3 className="mt-6 text-[clamp(28px,3.2vw,44px)] tracking-[-0.045em]">B2B Lead Generation &amp; Contact Research</h3>
            <p className="mt-4 text-[17px] text-[#a9bacc]">
              For a marketing agency targeting foundation repair, plumbing and construction businesses.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-10 gap-y-3 text-[13px] text-[#a0bad5]">
              <span>
                Client industry <b className="ml-1 font-semibold text-white">Marketing agency</b>
              </span>
              <span>
                My role <b className="ml-1 font-semibold text-white">Independent lead researcher</b>
              </span>
            </div>
          </div>

          <div className="work-stats relative mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-3">
            {CASE_STATS.map((s) => (
              <div key={s.label} className="bg-[#0c1f38] p-7">
                <strong className="flex items-baseline font-display text-[clamp(40px,4.4vw,60px)] font-[650] tracking-[-0.05em] text-white">
                  <Odometer value={s.value} />
                  {s.suffix && <span className="ml-0.5 text-[0.55em] text-blue">{s.suffix}</span>}
                </strong>
                <span className="work-stat-label mt-2 block text-[13px] text-[#a0bad5]">{s.label}</span>
              </div>
            ))}
          </div>
          <p className="relative mt-4 text-[12px] leading-relaxed text-[#7f93aa]">
            Based on the project’s spreadsheet summary. Email coverage means an email address was available; it is not a
            confirmed deliverability rate.
          </p>

          <div className="relative mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h4 className="font-display text-lg font-[650] tracking-[-0.03em]">The work</h4>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#a9bacc]">
                I independently handled the research, collection and organization of 3,885 reviewed business leads, preparing
                structured prospect databases for business development outreach.
              </p>
              <ul className="work-tasks mt-6 space-y-3">
                {CASE_WORK.map((t) => (
                  <li key={t} className="work-task flex gap-3 text-[15px] text-[#d0d9e5]">
                    <span className="mt-2.5 h-px w-4 shrink-0 bg-blue" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display text-lg font-[650] tracking-[-0.03em]">From research to handover</h4>
              <ol className="work-steps relative mt-6 space-y-5 pl-1">
                <span aria-hidden className="absolute bottom-4 left-[19px] top-4 w-px bg-white/10" />
                <span aria-hidden className="work-steps-fill absolute bottom-4 left-[19px] top-4 w-px origin-top bg-bright" />
                {RESEARCH_STEPS.map((step, i) => (
                  <li key={step} className="work-step relative flex items-center gap-4">
                    <span className="work-step-dot relative grid size-9 shrink-0 place-items-center rounded-full border border-white/15 bg-[#0c1f38] font-mono text-[11px] text-blue">
                      0{i + 1}
                    </span>
                    <span className="work-step-text text-[15px] text-white">{step}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.03] p-5 text-[14px] leading-[1.7] text-[#a9bacc]">
                <b className="block font-semibold text-white">Tools &amp; methods</b>
                Google Sheets, online business research, public directories, contact research, email outreach platforms and
                structured data organization.
              </div>
            </div>
          </div>

          {/* Collapsible campaign stats */}
          <div className="relative mt-10 border-t border-white/10 pt-6">
            <button
              type="button"
              onClick={toggleCampaign}
              aria-expanded={campaignOpen}
              aria-controls="campaign-panel"
              className="group flex w-full items-center justify-between text-left text-[15px] font-semibold"
            >
              Historical email outreach support
              <span className="grid size-8 place-items-center rounded-full bg-white/10 text-blue">
                <span className={`text-lg leading-none transition-transform duration-500 ${campaignOpen ? "rotate-45" : ""}`}>+</span>
              </span>
            </button>
            <div id="campaign-panel" className="h-0 overflow-hidden opacity-0">
              <p className="pt-4 text-[14px] leading-[1.7] text-[#a9bacc]">
                The campaign dashboard displayed four prospecting campaigns. These historical figures are separate from the
                lead database totals and do not establish revenue or results attributable solely to my research.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {CAMPAIGN.map((c) => (
                  <div key={c.label} className="campaign-stat rounded-xl bg-white/[0.05] p-4">
                    <b className="block font-display text-2xl font-[650] tracking-[-0.04em]">{c.value}</b>
                    <span className="text-[12px] text-[#a0bad5]">{c.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* ── Social media work ── */}
        <div id="social-work" className="mt-32">
          <div className="work-social-head flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <Eyebrow>Selected social media work</Eyebrow>
              <h2 className="mt-5 text-[clamp(34px,4.1vw,56px)] text-ink">
                Content that fits
                <br />
                <span className="text-[#467eae]">the business.</span>
              </h2>
            </div>
            <p className="max-w-[350px] text-[16px] leading-[1.7] text-muted">
              I personally handled content creation, scheduling and publishing for these business social media accounts.
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal track (full-bleed so cards can travel edge to edge) */}
      <div className="work-hwrap mt-14 overflow-hidden lg:py-6">
        <div className="work-track flex flex-col gap-6 px-6 lg:w-max lg:flex-row lg:pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] lg:pr-[10vw]">
          {PROJECTS.map((p, i) => (
            <article
              key={p.name}
              className="work-proj flex shrink-0 flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[0_30px_70px_-40px_rgba(11,34,60,0.45)] lg:w-[400px]"
            >
              <a
                href={p.image.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${p.name} original screenshot`}
                className="group relative block h-[300px] overflow-hidden bg-pale"
              >
                <Image
                  src={p.image.src}
                  alt={`${p.name} account screenshot showing published content`}
                  width={p.image.w}
                  height={p.image.h}
                  sizes="(min-width: 1024px) 460px, 100vw"
                  className="work-proj-img absolute inset-y-0 -left-[8%] h-full w-[116%] max-w-none object-cover object-top"
                />
                <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-navy/85 px-3.5 py-2 text-[12px] font-medium text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  View original screenshot <Arrow className="size-3" />
                </span>
              </a>
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.15em] text-[#53708f]">
                  <span>Client project</span>
                  <span className="font-mono text-bright">0{i + 1}</span>
                </div>
                <p className="mt-4 text-[13px] text-muted">{p.platform}</p>
                <h3 className="mt-1 text-[22px] tracking-[-0.035em] text-ink">{p.name}</h3>
                <ul className="mt-4 space-y-1.5 text-[14px] text-muted">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-2.5">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-blue" />
                      {it}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto pt-6 text-[12px] font-medium text-bright">Content creation · Scheduling · Publishing</p>
              </div>
            </article>
          ))}

          <article className="work-scope flex shrink-0 flex-col justify-between rounded-3xl bg-navy p-9 text-white lg:w-[440px]">
            <div>
              <span className="grid size-12 place-items-center rounded-xl bg-blue text-navy">
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M4 5h16v11H4zM8 20h8M12 16v4M8 12l2.5-3 2 2L16 8" />
                </svg>
              </span>
              <h3 className="mt-8 text-[26px] tracking-[-0.04em]">Social Media Management &amp; Content Creation</h3>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#a9bacc]">
                I work with each business’s branding, audience and communication goals to prepare relevant content and
                maintain an organized publishing schedule. Support includes planning, Canva design, caption preparation,
                content organization, scheduling and publishing, comment and message management, and community engagement.
              </p>
            </div>
            <span className="mt-8 text-[13px] font-medium text-blue">Instagram · LinkedIn · Facebook content support</span>
          </article>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6">
        {/* ── Reporting & data ── */}
        <div className="mt-32">
          <div className="work-report-head flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <Eyebrow>Reporting &amp; data</Eyebrow>
              <h2 className="mt-5 text-[clamp(34px,4.1vw,56px)] text-ink">
                Information,
                <br />
                <span className="text-[#467eae]">made useful.</span>
              </h2>
            </div>
            <p className="max-w-[350px] text-[16px] leading-[1.7] text-muted">
              Spreadsheet organization, operational reporting and clear visual summaries.
            </p>
          </div>

          <ul className="mt-12">
            {REPORTS.map((r, i) => (
              <li key={r.name} className="work-report relative">
                <span aria-hidden className="work-report-line absolute inset-x-0 top-0 h-px origin-left bg-line" />
                <div className="group relative overflow-hidden">
                  <span
                    aria-hidden
                    className="absolute inset-0 origin-bottom scale-y-0 bg-pale transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100"
                  />
                  <div className="relative grid grid-cols-[3rem_1fr] items-center gap-x-4 gap-y-1 px-2 py-6 sm:grid-cols-[4rem_1.1fr_1fr_2rem]">
                    <span className="overflow-hidden">
                      <span className="work-report-cell block font-mono text-xs text-[#9aabbd]">0{i + 1}</span>
                    </span>
                    <span className="overflow-hidden">
                      <span className="work-report-cell block font-display text-xl font-[650] tracking-[-0.035em] text-ink">
                        {r.name}
                      </span>
                    </span>
                    <span className="col-start-2 overflow-hidden sm:col-start-auto">
                      <span className="work-report-cell block text-[14px] text-muted">{r.desc}</span>
                    </span>
                    <span className="hidden overflow-hidden sm:block">
                      <span className="work-report-cell block text-bright">
                        <span className="block transition-transform duration-500 group-hover:rotate-45">
                          <Arrow className="size-4" />
                        </span>
                      </span>
                    </span>
                  </div>
                </div>
              </li>
            ))}
            <li aria-hidden className="h-px bg-line" />
          </ul>

          <div className="work-report-ctas mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={DRIVE_REPORTS}
              target="_blank"
              rel="noopener noreferrer"
              className="work-report-cta inline-flex items-center gap-6 rounded-lg bg-blue px-6 py-4 text-sm font-[650] text-navy transition-colors hover:bg-[#b0d1ff]"
            >
              Open Reporting &amp; Data collection <Arrow className="size-3.5" />
            </a>
            <a
              href={DRIVE_DESIGN}
              target="_blank"
              rel="noopener noreferrer"
              className="work-report-cta inline-flex items-center gap-3 text-sm font-semibold text-ink underline-offset-4 hover:text-bright hover:underline"
            >
              Explore design work <Arrow className="size-3.5" />
            </a>
          </div>
        </div>

        {/* ── CRM support ── */}
        <div className="work-crm relative mt-24 grid gap-10 overflow-hidden rounded-3xl border border-line bg-white p-8 sm:p-12 lg:grid-cols-2 lg:gap-16">
          <span
            aria-hidden
            className="work-crm-scan pointer-events-none absolute inset-x-0 top-0 h-[10%] bg-gradient-to-b from-transparent via-blue/25 to-transparent opacity-0"
          />
          <div className="relative">
            <Eyebrow>Accurate records. Dependable support.</Eyebrow>
            <h3 className="mt-5 text-[clamp(26px,2.8vw,38px)] tracking-[-0.045em] text-ink">CRM &amp; Contact Database Support</h3>
            <p className="mt-4 text-[16px] leading-[1.7] text-muted">
              Practical assistance using GoHighLevel and client-specific CRM platforms. I adapt to your existing setup and
              follow your established procedures.
            </p>
          </div>
          <ul className="relative space-y-3 self-center">
            {CRM.map((c) => (
              <li key={c} className="work-crm-item flex items-center gap-4 rounded-xl border border-line bg-pale/60 px-5 py-3.5 text-[15px] text-ink">
                <span className="size-2 shrink-0 rounded-full bg-bright" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

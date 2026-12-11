"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(Flip, ScrollTrigger, useGSAP);

type Category = "admin" | "crm" | "creative" | "ai";
type Filter = "all" | Category;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All tools" },
  { id: "admin", label: "Admin & planning" },
  { id: "crm", label: "CRM & research" },
  { id: "creative", label: "Content & marketing" },
  { id: "ai", label: "AI support" },
];

// [name, logo file, label, category] — list and labels from the original site
const TOOLS: [string, string, string, Category][] = [
  ["Microsoft Office", "office-com.png", "Documents & spreadsheets", "admin"],
  ["Google Workspace", "workspace-google-com.png", "Collaboration & admin", "admin"],
  ["Gmail", "mail-google-com.png", "Inbox management", "admin"],
  ["Outlook", "outlook-com.jpg", "Email & calendar", "admin"],
  ["Trello", "trello-com.png", "Task tracking", "admin"],
  ["Notion", "notion-so.png", "Notes & organisation", "admin"],
  ["Asana", "asana-com.png", "Project coordination", "admin"],
  ["Google Drive", "drive-google-com.png", "Files & handovers", "admin"],
  ["GoHighLevel", "gohighlevel-com.png", "CRM support", "crm"],
  ["Apollo", "apollo-io.png", "Prospect research", "crm"],
  ["Zillow", "zillow-com.png", "Property research", "crm"],
  ["Canva", "canva-com.jpg", "Graphics & content", "creative"],
  ["CapCut", "capcut-com.png", "Short-form video", "creative"],
  ["Meta Business Suite", "business-facebook-com.png", "Social media", "creative"],
  ["Hootsuite", "hootsuite-com.png", "Social scheduling", "creative"],
  ["Tailwind", "tailwindapp-com.png", "Content planning", "creative"],
  ["Mailchimp", "mailchimp-com.png", "Email marketing", "creative"],
  ["ActiveCampaign", "activecampaign-com.png", "Email campaigns", "creative"],
  ["Gumbamail", "gumbamail-com.png", "Email campaigns", "creative"],
  ["ChatGPT", "chatgpt-com.png", "Approved AI support", "ai"],
  ["Claude", "claude-ai.png", "Approved AI support", "ai"],
  ["Grok", "grok-com.png", "Approved AI support", "ai"],
];

const countFor = (f: Filter) => TOOLS.filter((t) => f === "all" || t[3] === f).length + (f === "all" || f === "crm" ? 1 : 0);

/*
 * Animation rule (same as the other sections): an element GSAP moves never also
 * carries a CSS `transition-transform`; hover effects go on an inner element.
 *
 * Filtering uses GSAP Flip: record tile positions, let React hide/show tiles,
 * then animate every tile from its old box to its new one.
 */
export default function Tools() {
  const root = useRef<HTMLElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  const choose = (f: Filter, btn: HTMLButtonElement) => {
    if (f === filter) return;
    flipState.current = Flip.getState(".tool-tile");

    // Slide the pill under the chosen tab
    const pill = root.current?.querySelector<HTMLElement>(".tools-pill");
    if (pill) {
      gsap.to(pill, {
        x: btn.offsetLeft,
        y: btn.offsetTop,
        width: btn.offsetWidth,
        height: btn.offsetHeight,
        duration: 0.7,
        ease: "elastic.out(1, 0.75)",
      });
    }

    // Count up / down to the new number of tools
    const counter = root.current?.querySelector<HTMLElement>(".tools-count");
    if (counter) {
      const from = { v: Number(counter.textContent) };
      gsap.to(from, {
        v: countFor(f),
        duration: 0.6,
        ease: "power2.out",
        onUpdate: () => {
          counter.textContent = String(Math.round(from.v));
        },
      });
    }

    setFilter(f);
  };

  // ── Flip after React has shown/hidden tiles ──────────────────
  useGSAP(
    () => {
      const state = flipState.current;
      if (!state) return;
      flipState.current = null;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      Flip.from(state, {
        targets: ".tool-tile",
        duration: reduce ? 0 : 0.7,
        ease: "power3.inOut",
        absolute: true,
        stagger: 0.02,
        onEnter: (els) =>
          gsap.fromTo(els, { opacity: 0, scale: 0.6, rotate: -8 }, { opacity: 1, scale: 1, rotate: 0, duration: 0.55, delay: 0.2, stagger: 0.03, ease: "back.out(1.7)" }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.6, rotate: 8, duration: 0.35, ease: "power2.in" }),
      });
    },
    { scope: root, dependencies: [filter] },
  );

  // ── Scroll-in + cursor spotlight ─────────────────────────────
  useGSAP(
    () => {
      // Keep the pill under the active tab (on load, after fonts, on resize)
      const placePill = () => {
        const active = root.current?.querySelector<HTMLElement>('.tools-tab[aria-pressed="true"]');
        const pill = root.current?.querySelector<HTMLElement>(".tools-pill");
        if (!active || !pill) return;
        gsap.set(pill, { x: active.offsetLeft, y: active.offsetTop, width: active.offsetWidth, height: active.offsetHeight });
      };
      placePill();
      document.fonts?.ready.then(placePill);
      window.addEventListener("resize", placePill);

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const replay = "play none none reverse";

        // Heading lines un-skew upward
        gsap.from(".tools-line", {
          yPercent: 100,
          skewY: 7,
          duration: 1,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: { trigger: ".tools-head", start: "top 80%", toggleActions: replay },
        });
        gsap.from(".tools-sub", {
          opacity: 0,
          y: 20,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".tools-head", start: "top 75%", toggleActions: replay },
        });

        // Tabs drop in
        gsap.from(".tools-tabbar", {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".tools-tabbar", start: "top 88%", toggleActions: replay },
        });

        // Tiles ripple out from the centre of the grid (animate the inner
        // element so Flip keeps sole control of the tile box)
        gsap.from(".tool-inner", {
          scale: 0.5,
          opacity: 0,
          rotateX: -60,
          duration: 0.9,
          ease: "power3.out",
          stagger: { grid: "auto", from: "center", amount: 0.7 },
          scrollTrigger: { trigger: ".tools-grid", start: "top 82%", toggleActions: replay },
        });

        gsap.from(".tools-note", {
          opacity: 0,
          y: 20,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".tools-note", start: "top 95%", toggleActions: replay },
        });

        // Spotlight follows the cursor across the grid
        const grid = root.current?.querySelector<HTMLElement>(".tools-grid");
        const glow = root.current?.querySelector<HTMLElement>(".tools-glow");
        if (!grid || !glow || !window.matchMedia("(pointer: fine)").matches) return;
        gsap.set(glow, { xPercent: -50, yPercent: -50 });
        const gx = gsap.quickTo(glow, "x", { duration: 0.5, ease: "power3.out" });
        const gy = gsap.quickTo(glow, "y", { duration: 0.5, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = grid.getBoundingClientRect();
          gx(e.clientX - r.left);
          gy(e.clientY - r.top);
        };
        const enter = () => gsap.to(glow, { opacity: 1, duration: 0.4 });
        const leave = () => gsap.to(glow, { opacity: 0, duration: 0.4 });
        grid.addEventListener("pointermove", move);
        grid.addEventListener("pointerenter", enter);
        grid.addEventListener("pointerleave", leave);
        return () => {
          grid.removeEventListener("pointermove", move);
          grid.removeEventListener("pointerenter", enter);
          grid.removeEventListener("pointerleave", leave);
        };
      });

      return () => {
        window.removeEventListener("resize", placePill);
        mm.revert();
      };
    },
    { scope: root },
  );

  const visible = (c: Category) => filter === "all" || filter === c;

  return (
    <section ref={root} id="tools" className="relative overflow-hidden bg-navy py-28 text-white lg:py-36">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/3 size-[30rem] rounded-full bg-bright/15 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* ── Heading ── */}
        <div className="tools-head flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="flex items-center text-[11px] font-bold uppercase tracking-[0.15em] text-[#a0bad5]">
              <span className="mr-2.5 inline-block size-1.5 rounded-full bg-blue" />
              04 / My everyday toolkit
            </p>
            <h2 className="mt-5 text-[clamp(34px,4.1vw,56px)]">
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="tools-line block origin-left">Familiar tools.</span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="tools-line block origin-left text-[#95c4ff]">Flexible workflows.</span>
              </span>
            </h2>
          </div>
          <p className="tools-sub max-w-[350px] text-[16px] leading-[1.7] text-[#a9bacc]">
            A broad toolkit, with room for yours. Explore tools I work with across admin, CRM, research, content and
            collaboration.
          </p>
        </div>

        {/* ── Filters ── */}
        <div className="tools-tabbar mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filter tools" className="relative flex flex-wrap gap-1 rounded-2xl border border-white/10 bg-white/[0.04] p-1.5">
            <span aria-hidden className="tools-pill pointer-events-none absolute left-0 top-0 rounded-xl bg-blue" />
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={(e) => choose(f.id, e.currentTarget)}
                className={`tools-tab relative rounded-xl px-4 py-2.5 text-[13px] font-semibold transition-colors duration-300 ${
                  filter === f.id ? "text-navy" : "text-[#d0d9e5] hover:text-white"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <p className="text-[13px] text-[#a0bad5]" aria-live="polite">
            Showing <span className="tools-count font-mono font-semibold text-white">{countFor("all")}</span> tools
          </p>
        </div>

        {/* ── Grid ── */}
        <div className="tools-grid relative mt-8 grid grid-cols-1 gap-3 [perspective:1000px] min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <span
            aria-hidden
            className="tools-glow pointer-events-none absolute left-0 top-0 size-72 rounded-full bg-blue/30 opacity-0 blur-3xl"
          />
          {TOOLS.map(([name, logo, label, cat]) => (
            <div key={name} className="tool-tile relative" data-flip-id={name} hidden={!visible(cat)}>
              <div className="tool-inner group flex h-full items-center gap-4 rounded-2xl border border-white/10 bg-[#0c1f38]/80 p-4 backdrop-blur-sm transition-colors duration-300 hover:border-blue/50 hover:bg-[#10284a]/90">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white p-2 shadow-[0_6px_20px_-8px_rgba(0,0,0,0.5)]">
                  <span className="block transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-rotate-6 group-hover:scale-110">
                    <Image src={`/images/logos/${logo}`} alt={`${name} logo`} width={32} height={32} className="size-8 object-contain" />
                  </span>
                </span>
                <div className="min-w-0">
                  <b className="block truncate text-[15px] font-semibold">{name}</b>
                  <small className="block truncate text-[12px] text-[#a0bad5]">{label}</small>
                </div>
              </div>
            </div>
          ))}
          <div className="tool-tile relative" data-flip-id="your-crm" hidden={!visible("crm")}>
            <div className="tool-inner flex h-full items-center gap-4 rounded-2xl border border-dashed border-blue/40 bg-blue/[0.06] p-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-blue text-2xl font-light text-navy">+</span>
              <div className="min-w-0">
                <b className="block truncate text-[15px] font-semibold">Your CRM &amp; MLS</b>
                <small className="block truncate text-[12px] text-[#a0bad5]">Client-specific systems</small>
              </div>
            </div>
          </div>
        </div>

        <p className="tools-note mt-10 max-w-3xl text-[13px] leading-[1.7] text-[#7f93aa]">
          This is a selection of my toolkit, not a limit. I adapt to client-specific CRMs and learn new systems as needed.
          Experience varies by platform and task; we’ll agree on the support you need. AI-assisted tasks follow
          client-approved workflows.
        </p>
      </div>
    </section>
  );
}

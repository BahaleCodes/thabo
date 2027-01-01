"use client";

import { useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { JourneyData } from "@/app/lib/types";
import { Chevron, Reveal, SectionHeader, ButtonArrow } from "@/app/components/ui";

const EASE_OUT_QUART = [0.25, 1, 0.5, 1] as const;
const DESKTOP_QUERY = "(min-width: 1024px)";

function useIsDesktop() {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(DESKTOP_QUERY);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false
  );
}

// Left offset of column i in a 3-up grid with a 2rem gap, so rail markers sit
// exactly above each stage's trigger.
const columnStart = (i: number, count: number) =>
  `calc(${i} * (100% + 2rem) / ${count})`;

// Approach-style stepper: one stage open at a time. Horizontal rail on
// desktop, vertical rail on mobile.
function Journey({ data }: { data: JourneyData }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const isDesktop = useIsDesktop();
  if (!data) return null;

  const stages = data.milestones;

  return (
    <section id="journey" className="border-b border-rule py-section">
      <div className="page-x">
        <SectionHeader
          index="02"
          label="Journey"
          heading={data.heading}
          lead="From client delivery to senior consulting, with systems architecture next."
        />

        {/* Desktop rail */}
        <div className="relative mt-20 hidden lg:block" aria-hidden="true">
          <div className="h-px w-full bg-rule" />
          <div
            className="absolute left-0 top-0 h-px bg-ink transition-[width] duration-slow ease-out-quart"
            style={{ width: columnStart(active, stages.length) }}
          />
          {stages.map((_, i) => (
            <span
              key={i}
              className={`absolute top-0 h-3.5 w-3.5 -translate-y-1/2 border border-ink transition-colors duration-base ${
                i <= active ? "bg-ink" : "bg-paper"
              }`}
              style={{ left: columnStart(i, stages.length) }}
            />
          ))}
          <Chevron
            className="absolute top-0 ml-6 h-8 -translate-y-1/2 transition-[left] duration-slow ease-out-quart"
            style={{ left: columnStart(active, stages.length) }}
          />
        </div>

        <div className="mt-12 lg:mt-16 lg:grid lg:grid-cols-3 lg:gap-8">
          {stages.map((stage, i) => {
            const open = i === active;
            const panelId = `journey-panel-${i}`;
            const triggerId = `journey-trigger-${i}`;
            return (
              <div
                key={i}
                className="relative border-l border-rule pb-10 pl-8 last:pb-0 lg:border-l-0 lg:pb-0 lg:pl-0"
              >
                {/* Mobile marker */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[7.5px] top-1.5 h-3.5 w-3.5 border border-ink lg:hidden ${
                    open ? "bg-lime" : i < active ? "bg-ink" : "bg-paper"
                  }`}
                />
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setActive(i)}
                    className="w-full text-left"
                  >
                    <span className="label block text-ink-soft">
                      {String(i + 1).padStart(2, "0")} / {stage.phase}
                    </span>
                    <span
                      className={`mt-3 block font-display text-stage font-extrabold transition-colors duration-base ${
                        open ? "text-ink" : "text-ink-soft hover:text-ink"
                      }`}
                    >
                      {stage.phase}
                    </span>
                  </button>
                </h3>

                {/* Mobile panel renders inline under its trigger. */}
                {!isDesktop && (
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        key="panel"
                        initial={reduce ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={reduce ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.5, ease: EASE_OUT_QUART }}
                        className="overflow-hidden"
                      >
                        <StagePanel
                          id={panelId}
                          labelledBy={triggerId}
                          stage={stage}
                          next={stages[i + 1]?.phase}
                          onNext={() => setActive(i + 1)}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            );
          })}
        </div>

        {/* Desktop panel spans the full width below the rail. */}
        {isDesktop && (
        <Reveal>
          {stages.map((stage, i) =>
            i === active ? (
              <div key={i} className="anim-slide-in">
                <StagePanel
                  id={`journey-panel-${i}`}
                  labelledBy={`journey-trigger-${i}`}
                  stage={stage}
                  next={stages[i + 1]?.phase}
                  onNext={() => setActive(i + 1)}
                  wide
                />
              </div>
            ) : null
          )}
        </Reveal>
        )}

        {data.credentials?.length > 0 && (
          <Reveal className="mt-20 lg:mt-28">
            <div className="grid gap-8 lg:grid-cols-12">
              <h3 className="label text-ink lg:col-span-4">Education &amp; certifications</h3>
              <dl className="border-t border-ink lg:col-span-8">
                {data.credentials.map((credential, i) => (
                  <div
                    key={credential.label}
                    className="grid gap-1 border-b border-rule py-5 sm:grid-cols-[3rem_12rem_1fr] sm:gap-4"
                  >
                    <span aria-hidden="true" className="label hidden pt-0.5 text-ink-soft sm:block">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <dt className="label pt-0.5 text-ink-soft">{credential.label}</dt>
                    <dd className="text-base text-ink">{credential.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

function StagePanel({
  id,
  labelledBy,
  stage,
  next,
  onNext,
  wide = false,
}: {
  id: string;
  labelledBy: string;
  stage: JourneyData["milestones"][number];
  next?: string;
  onNext: () => void;
  wide?: boolean;
}) {
  return (
    <div
      id={id}
      role="region"
      aria-labelledby={labelledBy}
      className={`mt-6 ${wide ? "mt-12 grid grid-cols-12 gap-8 border-t border-ink pt-10" : ""}`}
    >
      <div className={wide ? "col-span-5" : ""}>
        <p className="font-display text-h3 font-bold">{stage.role}</p>
        <p className="label mt-3 text-ink-soft">
          {stage.organization} &middot; {stage.period}
        </p>
        <p className="mt-5 text-base text-ink-soft">{stage.summary}</p>
      </div>

      <div className={wide ? "col-span-6 col-start-7" : "mt-6"}>
        {stage.highlights?.length > 0 && (
          <ul className="space-y-3">
            {stage.highlights.map((highlight, j) => (
              <li key={j} className="flex items-start gap-3 text-base">
                <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 bg-ink" />
                {highlight}
              </li>
            ))}
          </ul>
        )}

        {next ? (
          <button
            type="button"
            onClick={onNext}
            className="group mt-8 inline-flex min-h-11 items-center gap-2 text-small font-semibold text-ink"
          >
            <span className="drawn-link">Next: {next}</span>
            <ButtonArrow />
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default Journey;

"use client";

import type { AiData } from "@/app/lib/types";
import { BracketIndex, Chevron, Reveal } from "@/app/components/ui";

function AI({ data }: { data: AiData }) {
  if (!data) return null;

  return (
    <section id="ai" className="border-b border-rule bg-paper-deep py-section">
      <div className="page-x grid gap-16 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <BracketIndex index="05" label="Approach" />
          <h2 className="mt-10 font-display text-h2 font-extrabold">
            {data.heading}
          </h2>

          {/* Workflow as a run of capsules; the last step is the active one. */}
          <ol className="mt-12 flex flex-wrap items-center gap-x-2 gap-y-3" aria-label="Workflow">
            {data.workflow.map((step, i) => {
              const last = i === data.workflow.length - 1;
              return (
                <li key={step} className="flex items-center gap-2">
                  <span
                    className={`inline-flex min-h-9 items-center rounded-full border border-ink px-4 font-mono text-[0.8125rem] ${
                      last ? "bg-lime" : "bg-paper"
                    }`}
                  >
                    {step}
                  </span>
                  {!last && <Chevron fill="ink" className="h-3" />}
                </li>
              );
            })}
          </ol>
        </Reveal>

        <div className="border-t border-ink lg:col-span-6 lg:col-start-7">
          {data.paragraphs.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.09}>
              <div className="grid grid-cols-[3rem_1fr] gap-4 border-b border-rule py-8">
                <span className="label pt-1 text-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-[1.0625rem] leading-[1.625] text-ink">
                  {paragraph}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AI;

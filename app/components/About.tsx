"use client";

import type { AboutData } from "@/app/lib/types";
import { BracketIndex, Chevron, Reveal, SquarePeriod } from "@/app/components/ui";

function About({ data }: { data: AboutData }) {
  if (!data) return null;

  const rows = data.paragraphs.map((paragraph, i) => ({
    paragraph,
    word: data.pillars?.[i],
    fill: (i + 1) / data.paragraphs.length,
  }));

  return (
    <section id="about" className="border-b border-rule py-section">
      <div className="page-x">
        <Reveal>
          <BracketIndex index="01" label="About" />
          <h2 className="mt-10 font-display text-[clamp(2.75rem,1rem+8.6vw,10rem)] font-extrabold leading-[0.92] tracking-[-0.045em]">
            {data.heading}
            <SquarePeriod />
          </h2>
        </Reveal>

        <div className="mt-16 border-t border-ink lg:mt-24">
          {rows.map((row, i) => (
            <Reveal key={i}>
              <div className="group grid gap-8 border-b border-rule py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
                <div className="min-w-0 lg:col-span-7">
                  {row.word ? (
                    <p
                      aria-hidden="true"
                      className="font-display text-[clamp(3rem,1.2rem+6.6vw,7.5rem)] font-extrabold lowercase leading-[0.92] tracking-[-0.045em] transition-transform duration-base ease-out-quart group-hover:translate-x-2"
                    >
                      {row.word}
                    </p>
                  ) : null}
                  {/* Progress capsule: fills a third, two thirds, then full. */}
                  <div className="mt-6 flex items-center gap-3">
                    <div className="h-5 w-full max-w-xs overflow-hidden rounded-full border border-ink">
                      <div
                        className="h-full rounded-full bg-lime"
                        style={{ width: `${row.fill * 100}%` }}
                      />
                    </div>
                    <Chevron className="h-5 shrink-0" />
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <p className="label text-ink-soft">
                    {String(i + 1).padStart(2, "0")}
                    {row.word ? ` / ${row.word}` : ""}
                  </p>
                  <p className="lead mt-4 text-ink">{row.paragraph}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {data.quote && (
          <Reveal>
            <figure className="mt-12 flex items-start gap-4">
              <span aria-hidden="true" className="mt-1 h-3 w-3 shrink-0 bg-lime outline outline-1 outline-ink" />
              <blockquote className="max-w-2xl font-mono text-small text-ink-soft">
                &ldquo;{data.quote.text}&rdquo;
              </blockquote>
            </figure>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export default About;

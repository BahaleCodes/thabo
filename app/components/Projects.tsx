"use client";

import type { FeaturedRepo } from "@/app/lib/types";
import { Reveal, SectionHeader, TextAction } from "@/app/components/ui";

function formatUpdated(pushedAt: string | null): string | null {
  if (!pushedAt) return null;
  const date = new Date(pushedAt);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-ZA", { month: "short", year: "numeric" });
}

const INK = "#0B0B0B";
const GREY = "#C6C6C6";
const LIME = "#E6FF19";

// Abstract illustrations: ink and grey linework with exactly one lime highlight.
function Illustration({ variant }: { variant: number }) {
  const common = { stroke: INK, strokeWidth: 1.5, vectorEffect: "non-scaling-stroke" as const };
  const scenes = [
    // Ledger bars, one highlighted.
    <g key="bars">
      {[60, 110, 80, 140, 100, 120].map((h, i) => (
        <rect key={i} x={60 + i * 48} y={170 - h} width={28} height={h} fill={i === 3 ? LIME : "none"} {...common} />
      ))}
      <line x1={40} y1={170} x2={360} y2={170} {...common} />
    </g>,
    // Chevron sequence.
    <g key="chevrons">
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M${80 + i * 60} 50 L${120 + i * 60} 100 L${80 + i * 60} 150`}
          fill="none"
          {...common}
          stroke={i === 3 ? INK : GREY}
          strokeWidth={i === 3 ? 10 : 1.5}
        />
      ))}
      <rect x={300} y={92} width={16} height={16} fill={LIME} {...common} />
    </g>,
    // Booking grid of capsules.
    <g key="grid">
      {Array.from({ length: 12 }).map((_, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        return (
          <rect
            key={i}
            x={70 + col * 68}
            y={45 + row * 40}
            width={56}
            height={24}
            rx={12}
            fill={i === 6 ? LIME : "none"}
            {...common}
            stroke={i === 6 ? INK : i % 3 === 0 ? INK : GREY}
          />
        );
      })}
    </g>,
    // Queue: nodes on a rail.
    <g key="queue">
      <line x1={50} y1={100} x2={350} y2={100} {...common} stroke={GREY} />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={80 + i * 60} cy={100} r={i === 1 ? 16 : 10} fill={i === 1 ? LIME : "#F5F5ED"} {...common} />
      ))}
      <rect x={60} y={140} width={120} height={1} fill={INK} />
    </g>,
    // Gallery frames.
    <g key="frames">
      <rect x={70} y={40} width={150} height={120} fill="none" {...common} />
      <rect x={235} y={40} width={95} height={55} fill="none" {...common} stroke={GREY} />
      <rect x={235} y={105} width={95} height={55} fill={LIME} {...common} />
      <path d="M70 160 L130 100 L170 140 L220 90" fill="none" {...common} />
    </g>,
    // Stacked layers, the top one highlighted.
    <g key="layers">
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={110 + i * 14}
          y={50 + i * 26}
          width={180}
          height={44}
          fill={i === 0 ? LIME : "#ECECDF"}
          {...common}
          stroke={i === 3 ? GREY : INK}
        />
      ))}
    </g>,
    // Match rings converging on one point.
    <g key="rings">
      {[70, 50, 30].map((r, i) => (
        <circle key={r} cx={200} cy={100} r={r} fill="none" {...common} stroke={i === 0 ? GREY : INK} />
      ))}
      <circle cx={200} cy={100} r={10} fill={LIME} {...common} />
      <line x1={60} y1={100} x2={130} y2={100} {...common} />
      <line x1={270} y1={100} x2={340} y2={100} {...common} stroke={GREY} />
    </g>,
    // Rising steps.
    <g key="steps">
      <path d="M60 170 H120 V140 H180 V110 H240 V80 H300 V50 H340" fill="none" {...common} />
      <rect x={240} y={80} width={60} height={90} fill={LIME} {...common} />
      <line x1={60} y1={170} x2={340} y2={170} {...common} stroke={GREY} />
    </g>,
  ];
  return (
    <svg viewBox="0 0 400 200" aria-hidden="true" className="h-full w-full">
      {scenes[variant % scenes.length]}
    </svg>
  );
}

function Projects({
  heading,
  repos,
}: {
  heading: string;
  repos: FeaturedRepo[];
}) {
  if (!repos?.length) return null;

  return (
    <section id="work" className="border-b border-rule py-section">
      <div className="page-x">
        <SectionHeader
          index="04"
          label="Work"
          heading={heading}
          lead="Products I have designed and built end to end. Each one is live, with the source on GitHub."
        />

        <div className="mt-16 grid gap-6 lg:mt-20 lg:grid-cols-2 lg:gap-8">
          {repos.map((repo, i) => {
            const updated = formatUpdated(repo.pushedAt);
            const wide = i === repos.length - 1 && repos.length % 2 === 1;
            return (
              <Reveal key={repo.slug} className={`h-full ${wide ? "lg:col-span-2" : ""}`}>
                <article
                  className={`flex h-full flex-col border border-ink bg-paper ${
                    wide ? "lg:flex-row" : ""
                  }`}
                >
                  <div
                    className={`aspect-[2/1] border-b border-ink bg-paper-deep ${
                      wide ? "lg:aspect-auto lg:w-1/2 lg:border-b-0 lg:border-r" : ""
                    }`}
                  >
                    <Illustration variant={i} />
                  </div>

                  <div className={`flex flex-1 flex-col p-6 sm:p-10 ${wide ? "lg:w-1/2" : ""}`}>
                    <p className="label flex flex-wrap gap-x-4 text-ink-soft">
                      <span className="text-ink">{String(i + 1).padStart(2, "0")}</span>
                      {repo.language && <span>{repo.language}</span>}
                      {updated && <span>Updated {updated}</span>}
                    </p>

                    <h3 className="mt-6 break-words font-display text-stage font-extrabold">
                      {repo.name}
                    </h3>

                    <p className="mt-5 text-[1.0625rem] leading-[1.625] text-ink-soft">
                      {repo.blurb}
                    </p>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {repo.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-ink px-3 py-1 font-mono text-[0.75rem] text-ink"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap gap-x-8 pt-8">
                      <TextAction href={repo.liveUrl} external>
                        View live site
                        <span className="sr-only"> for {repo.name}</span>
                      </TextAction>
                      <TextAction href={repo.githubUrl} external>
                        Source on GitHub
                        <span className="sr-only"> for {repo.name}</span>
                      </TextAction>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;

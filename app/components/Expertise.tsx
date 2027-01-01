"use client";

import { Cloud, Code2, Database, Users, type LucideIcon } from "lucide-react";
import type { ExpertiseData } from "@/app/lib/types";
import { Reveal, SectionHeader } from "@/app/components/ui";

const icons: LucideIcon[] = [Cloud, Database, Code2, Users];

function Expertise({ data }: { data: ExpertiseData }) {
  if (!data) return null;

  return (
    <section id="expertise" className="border-b border-rule py-section">
      <div className="page-x">
        <SectionHeader
          index="03"
          label="Expertise"
          heading={data.heading}
          lead="Four areas I work across, from the cloud platform up to how a team ships."
        />

        {/* Cards share hairlines instead of sitting apart with gaps. */}
        <div className="mt-16 grid border-l border-t border-rule sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {data.domains.map((domain, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={i} className="h-full" delay={i * 0.09}>
                <article className="group relative flex h-full flex-col border-b border-r border-rule px-6 py-10">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-1 w-full origin-left scale-x-0 bg-lime transition-transform duration-slow ease-out-quart group-hover:scale-x-100"
                  />
                  <div className="flex items-start justify-between">
                    <span className="label text-ink-soft">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Icon size={40} strokeWidth={1.25} aria-hidden="true" />
                  </div>

                  <h3 className="mt-10 font-display text-h3 font-bold">
                    {domain.title}
                  </h3>
                  <p className="mt-4 text-small text-ink-soft">
                    {domain.description}
                  </p>

                  <div className="mt-auto pt-8">
                    <div className="border-t border-rule pt-5">
                      <p className="label text-ink-soft">Toolkit</p>
                      <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.8125rem] text-ink">
                        {domain.skills.map((skill) => (
                          <li key={skill}>{skill}</li>
                        ))}
                      </ul>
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

export default Expertise;

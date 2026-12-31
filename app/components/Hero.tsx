import type { CSSProperties } from "react";
import type { MainData } from "@/app/lib/types";
import {
  BracketIndex,
  Chevron,
  SquarePeriod,
  buttonClass,
  ButtonArrow,
} from "@/app/components/ui";

// Entrance: the H1 lifts with no fade; everything else rises with a 90ms stagger.
const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

function Hero({ data }: { data: MainData }) {
  if (!data) return null;

  return (
    <section id="hero" className="border-b border-rule">
      <div className="page-x grid gap-12 pb-section pt-12 lg:grid-cols-12 lg:gap-8 lg:pt-20">
        <div className="flex flex-col lg:col-span-7">
          <div className="anim-rise" style={stagger(0)}>
            <BracketIndex index="00" label={data.location} />
          </div>

          <h1
            className="anim-lift mt-10 font-display text-display font-extrabold text-ink"
          >
            {data.name}
            <SquarePeriod />
          </h1>

          <p
            style={stagger(1)}
            className="anim-rise mt-8 font-display text-h3 font-bold text-ink"
          >
            {data.title}
          </p>

          <p style={stagger(2)} className="anim-rise lead mt-5 max-w-xl">
            {data.tagline}
          </p>

          <div
            style={stagger(3)}
            className="anim-rise mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <a href="#contact" className={buttonClass("primary")}>
              Get in touch
              <ButtonArrow />
            </a>
            {data.resumedownload && (
              <a
                href={data.resumedownload}
                download="Thabo_Mponya_CV_Modern.pdf"
                className={buttonClass("secondary")}
              >
                Download CV
                <ButtonArrow />
              </a>
            )}
          </div>
        </div>

        {/*
          Rendered as a real <img> (not next/image) so the indexable URL is the
          descriptive, human-readable path that the image sitemap and the
          Person/ImageObject structured data both point at. Google Images keys
          off the src in the HTML; a /_next/image?url=... wrapper buries the
          filename in a query string and splits the signal.
        */}
        <figure
          style={stagger(2)}
          className="anim-rise m-0 w-full max-w-md lg:col-span-5 lg:max-w-none lg:justify-self-end"
        >
          <div className="relative border border-ink bg-paper-deep">
            <img
              src="/images/thabo-mponya.jpg"
              srcSet="/images/thabo-mponya-400.jpg 400w, /images/thabo-mponya-640.jpg 640w, /images/thabo-mponya-800.jpg 800w, /images/thabo-mponya.jpg 1001w"
              sizes="(max-width: 1024px) 90vw, 40vw"
              width={1001}
              height={1001}
              alt="Thabo Mponya, Azure administrator and software engineer based in Johannesburg, South Africa"
              title="Thabo Mponya"
              fetchPriority="high"
              decoding="async"
              className="block aspect-square w-full object-cover object-top grayscale-[35%] lg:aspect-[4/5]"
            />
            <Chevron
              echoes={2}
              className="absolute -bottom-px -right-px h-16 border-l border-t border-ink bg-paper p-3 sm:h-20"
            />
          </div>
          <figcaption className="label mt-3 flex justify-between gap-4 text-ink-soft">
            <span className="text-ink">Fig. 01</span>
            <span className="text-right">Portrait, Johannesburg</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export default Hero;

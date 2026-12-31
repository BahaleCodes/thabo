import { Reveal } from "@/app/components/Reveal";
export { Reveal };
import { ArrowRight } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

// Shared Apex Motus primitives: bracket index, square period, chevron,
// buttons and section header. Server-safe: no hooks here (see Reveal.tsx).

export function BracketIndex({
  index,
  label,
  className = "",
}: {
  index: string;
  label: string;
  className?: string;
}) {
  return (
    <p className={`label flex items-center gap-4 text-ink-soft ${className}`}>
      <span className="text-ink">[ {index} ]</span>
      <span>{label}</span>
    </p>
  );
}

// Solid lime square that replaces a full stop.
export function SquarePeriod({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`ml-[0.06em] inline-block h-[0.16em] w-[0.16em] bg-lime align-baseline ${className}`}
    />
  );
}

// Right-pointing chevron with optional outlined echoes behind it.
export function Chevron({
  echoes = 0,
  fill = "lime",
  className = "",
  style,
}: {
  echoes?: number;
  fill?: "lime" | "ink";
  className?: string;
  style?: CSSProperties;
}) {
  const path = "M0 0 L40 50 L0 100 L22 100 L62 50 L22 0 Z";
  const solid = fill === "lime" ? "#E6FF19" : "#0B0B0B";
  const width = 62 + echoes * 30;
  return (
    <svg
      viewBox={`0 0 ${width} 100`}
      aria-hidden="true"
      className={className}
      style={style}
      fill="none"
    >
      {Array.from({ length: echoes }).map((_, i) => (
        <path
          key={i}
          d={path}
          transform={`translate(${i * 30} 0)`}
          stroke="#0B0B0B"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          opacity={0.25 + (i / Math.max(echoes, 1)) * 0.5}
        />
      ))}
      <path
        d={path}
        transform={`translate(${echoes * 30} 0)`}
        fill={solid}
        stroke="#0B0B0B"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

type ButtonVariant = "primary" | "secondary" | "ink";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-lime text-ink hover:bg-ink hover:text-lime active:bg-lime-deep active:text-ink sm:min-w-64",
  secondary:
    "bg-transparent text-ink hover:bg-ink hover:text-paper active:bg-ink/90 sm:min-w-56",
  ink: "bg-ink text-paper hover:bg-paper hover:text-ink active:bg-paper-deep sm:min-w-64",
};

export function buttonClass(variant: ButtonVariant = "primary") {
  return `group inline-flex min-h-12 w-full items-center justify-between gap-6 border border-ink px-5 py-3 text-small font-semibold leading-none tracking-[-0.01em] transition-colors duration-base ease-standard active:translate-y-px disabled:pointer-events-none disabled:opacity-60 sm:w-auto ${variantClasses[variant]}`;
}

export function ButtonArrow() {
  return (
    <ArrowRight
      size={16}
      aria-hidden="true"
      className="shrink-0 transition-transform duration-base ease-out-quart group-hover:translate-x-0.5"
    />
  );
}

export function TextAction({
  href,
  children,
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex min-h-11 items-center gap-2 text-small font-semibold text-ink ${className}`}
    >
      <span className="drawn-link">{children}</span>
      <ButtonArrow />
    </a>
  );
}

export function SectionHeader({
  index,
  label,
  heading,
  lead,
}: {
  index: string;
  label: string;
  heading: ReactNode;
  lead?: ReactNode;
}) {
  return (
    <Reveal>
      <BracketIndex index={index} label={label} />
      <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8">
        <h2 className="font-display text-h2 font-extrabold lg:col-span-7">
          {heading}
        </h2>
        {lead ? (
          <p className="lead self-end lg:col-span-5">{lead}</p>
        ) : null}
      </div>
    </Reveal>
  );
}

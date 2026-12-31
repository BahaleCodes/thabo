import type { Config } from "tailwindcss";

// Apex Motus design tokens: warm paper, black ink, hairline rules and a single
// lime signal colour. Lime is decorative on paper (1.03:1) — never use it for
// text there; on lime, use ink.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F5F5ED",
        "paper-deep": "#ECECDF",
        ink: "#0B0B0B",
        "ink-soft": "#4F4F4A",
        rule: "#C6C6C6",
        lime: "#E6FF19",
        "lime-deep": "#CFE600",
      },
      fontFamily: {
        display: ["var(--font-manrope)", "ui-sans-serif", "sans-serif"],
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        display: ["clamp(2.75rem, 1.5rem + 5.6vw, 6.25rem)", { lineHeight: "0.96", letterSpacing: "-0.045em" }],
        contact: ["clamp(2.75rem, 1.4rem + 6.2vw, 7rem)", { lineHeight: "0.94", letterSpacing: "-0.045em" }],
        h2: ["clamp(2.125rem, 1.4rem + 3.2vw, 4.75rem)", { lineHeight: "1", letterSpacing: "-0.045em" }],
        stage: ["clamp(2.25rem, 1.6rem + 3vw, 4rem)", { lineHeight: "1", letterSpacing: "-0.045em" }],
        tagline: ["clamp(1.5rem, 1rem + 2.4vw, 3rem)", { lineHeight: "1", letterSpacing: "-0.045em" }],
        h3: ["clamp(1.375rem, 1.15rem + 0.9vw, 2rem)", { lineHeight: "1.12", letterSpacing: "-0.03em" }],
        lead: ["clamp(1.0625rem, 0.98rem + 0.4vw, 1.3125rem)", { lineHeight: "1.55" }],
        small: ["0.9375rem", { lineHeight: "1.625" }],
        label: ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.14em" }],
      },
      maxWidth: {
        page: "90rem",
      },
      spacing: {
        gutter: "clamp(1.25rem, 0.5rem + 3vw, 3.5rem)",
        section: "clamp(5rem, 3rem + 8vw, 11rem)",
      },
      transitionDuration: {
        fast: "160ms",
        base: "260ms",
        slow: "700ms",
      },
      transitionTimingFunction: {
        standard: "cubic-bezier(0.4, 0, 0.2, 1)",
        "out-quart": "cubic-bezier(0.25, 1, 0.5, 1)",
      },
      borderRadius: {
        DEFAULT: "0",
      },
    },
  },
  plugins: [],
};

export default config;

"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SquarePeriod, buttonClass, ButtonArrow } from "@/app/components/ui";

const navLinks = [
  { label: "About", href: "about" },
  { label: "Journey", href: "journey" },
  { label: "Expertise", href: "expertise" },
  { label: "Work", href: "work" },
  { label: "Approach", href: "ai" },
  { label: "Contact", href: "contact" },
];

const EMAIL = "mollo.t.mponya@gmail.com";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      openRef.current?.focus();
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-base ease-standard ${
        scrolled
          ? "border-rule bg-paper/[0.92] backdrop-blur-md"
          : "border-transparent bg-paper"
      }`}
    >
      <nav
        aria-label="Primary"
        className="page-x flex h-16 items-center justify-between lg:h-[4.5rem]"
      >
        <a
          href="#hero"
          className="font-display text-xl font-extrabold tracking-[-0.045em] text-ink"
        >
          Thabo Mponya
          <SquarePeriod />
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={`#${link.href}`}
                className="drawn-link py-1 text-small font-medium text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className={`${buttonClass("primary")} hidden lg:inline-flex lg:w-auto`}>
          Get in touch
          <ButtonArrow />
        </a>

        <button
          ref={openRef}
          type="button"
          className="flex h-11 w-11 items-center justify-center border border-ink text-ink transition-colors duration-fast hover:bg-ink hover:text-paper lg:hidden"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <Menu size={20} aria-hidden="true" />
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex flex-col bg-paper lg:hidden"
          >
            <div className="page-x flex h-16 shrink-0 items-center justify-between border-b border-rule">
              <span className="font-display text-xl font-extrabold tracking-[-0.045em]">
                Thabo Mponya
                <SquarePeriod />
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center border border-ink text-ink"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <ul className="page-x flex-1 overflow-y-auto py-4">
              {navLinks.map((link, i) => (
                <li key={link.href} className="border-b border-rule">
                  <a
                    href={`#${link.href}`}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline gap-5 py-4 font-display text-[2rem] font-extrabold leading-none tracking-[-0.045em] text-ink"
                  >
                    <span className="label text-ink-soft">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="page-x shrink-0 space-y-4 border-t border-ink py-6">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className={buttonClass("primary")}
              >
                Get in touch
                <ButtonArrow />
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="label flex min-h-11 items-center text-ink-soft"
              >
                {EMAIL}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;

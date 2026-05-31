"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Link from "next/link";
import {
  Sun,
  Moon,
  ArrowRight,
  InstagramLogo,
  RedditLogo,
  LinkedinLogo,
  X,
  ShieldCheck,
} from "@phosphor-icons/react";

// =============================================================================
// THEME
// =============================================================================

export function useTheme() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const stored = localStorage.getItem("yuki-theme") as "dark" | "light" | null;
    const system: "dark" | "light" = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const initial = stored ?? system;
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  function toggle() {
    setTheme(prev => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("yuki-theme", next);
      return next;
    });
  }

  return { theme, toggle };
}

// =============================================================================
// ANIMATION CONSTANTS
// =============================================================================

export const E: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const VP = { once: true, amount: 0.15 } as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show:   { opacity: 1, y: 0 },
};
export const kineticIn = {
  hidden: { opacity: 0, y: 24, scale: 0.95 },
  show:   { opacity: 1, y: 0, scale: 1 },
};
export const cardIn = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: E } },
};
export const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.065, delayChildren: 0.04 } },
};

// =============================================================================
// SPARKLE
// =============================================================================

export function SparkleIcon({
  size = 14,
  className = "",
  style,
}: {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="currentColor" className={className} style={style} aria-hidden="true">
      <path d="M10 0 L11.8 8.2 L20 10 L11.8 11.8 L10 20 L8.2 11.8 L0 10 L8.2 8.2 Z" />
    </svg>
  );
}

// =============================================================================
// BUTTONS + LABEL
// =============================================================================

export function Label({ children, color = "#C084FC" }: { children: React.ReactNode; color?: string }) {
  return (
    <p className="text-[11px] font-semibold tracking-[0.15em] uppercase mb-3" style={{ color }}>
      {children}
    </p>
  );
}

export function PurpleBtn({
  children,
  type = "button",
  href,
}: {
  children: React.ReactNode;
  type?: "button" | "submit";
  href?: string;
}) {
  const cls = "bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-5 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center justify-center";
  if (href) {
    return (
      <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.12, ease: "easeOut" }} className="inline-flex">
        <Link href={href} className={cls}>{children}</Link>
      </motion.span>
    );
  }
  return (
    <motion.button type={type} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.12, ease: "easeOut" }} className={cls}>
      {children}
    </motion.button>
  );
}

export function GhostBtn({ children, href }: { children: React.ReactNode; href?: string }) {
  const cls = "bg-yk-surface-2 hover:bg-yk-surface-3 text-yk-muted hover:text-yk-fg px-5 py-2.5 rounded-lg text-sm font-medium border border-[var(--yk-border)] inline-flex items-center justify-center";
  if (href) {
    return (
      <motion.span whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.12, ease: "easeOut" }} className="inline-flex">
        <Link href={href} className={cls}>{children}</Link>
      </motion.span>
    );
  }
  return (
    <motion.button type="button" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.12, ease: "easeOut" }} className={cls}>
      {children}
    </motion.button>
  );
}

export function ArrowBtn({
  children,
  href,
  className = "",
}: {
  children: React.ReactNode;
  href?: string;
  className?: string;
}) {
  const cls = `flex items-center gap-1.5 text-sm font-medium text-yk-muted hover:text-yk-fg transition-colors group ${className}`;
  const inner = (
    <>
      {children}
      <span className="group-hover:translate-x-0.5 transition-transform"><ArrowRight size={14} /></span>
    </>
  );
  if (href) return <Link href={href} className={cls}>{inner}</Link>;
  return <button type="button" className={cls}>{inner}</button>;
}

// =============================================================================
// NAVBAR
// =============================================================================

const NAV_LINKS = [
  { label: "Features",  href: "/#features" },
  { label: "About",     href: "/about" },
  { label: "Resources", href: "/resources" },
];

export function Navbar() {
  const { theme, toggle } = useTheme();
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-[var(--yk-border-soft)]"
      style={{ background: "var(--yk-nav-bg)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* Left nav links — desktop only */}
        <div className="hidden md:flex items-center gap-6 min-w-0">
          {NAV_LINKS.map((item) => (
            <Link key={item.label} href={item.href} className="text-sm text-yk-muted hover:text-yk-fg transition-colors whitespace-nowrap">
              {item.label}
            </Link>
          ))}
        </div>

        {/* Logo — centered on desktop, left on mobile */}
        <Link href="/" className="font-display text-xl font-bold tracking-tight text-yk-fg md:absolute md:left-1/2 md:-translate-x-1/2 shrink-0">
          yuki.
        </Link>

        {/* Right cluster — theme toggle + CTA */}
        <div className="flex items-center gap-2 sm:gap-3 ml-auto shrink-0">
          <motion.button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.93 }}
            transition={{ duration: 0.12, ease: "easeOut" }}
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-yk-muted hover:text-yk-fg border border-[var(--yk-border)] bg-yk-surface-2 transition-colors"
          >
            <AnimatePresence mode="wait">
              {theme === "dark" ? (
                <motion.span key="sun" initial={{ opacity: 0, rotate: -30 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 30 }} transition={{ duration: 0.18 }}>
                  <Sun size={15} weight="bold" />
                </motion.span>
              ) : (
                <motion.span key="moon" initial={{ opacity: 0, rotate: 30 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: -30 }} transition={{ duration: 0.18 }}>
                  <Moon size={15} weight="bold" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
          <PurpleBtn href="/#join-waitlist">Join waitlist</PurpleBtn>
        </div>
      </div>
    </nav>
  );
}

// =============================================================================
// FOOTER
// =============================================================================

const FOOTER_COLS = [
  {
    heading: "Yuki",
    links: [
      { label: "About yuki",       href: "/about" },
      { label: "From the girlies", href: "/girlies" },
      { label: "Resources",        href: "/resources" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy policy",     href: "/privacy" },
      { label: "Terms & conditions", href: "/terms" },
    ],
  },
];

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/", Icon: InstagramLogo },
  { label: "Reddit",    href: "https://reddit.com/",    Icon: RedditLogo },
  { label: "LinkedIn",  href: "https://linkedin.com/",  Icon: LinkedinLogo },
] as const;

export function Footer() {
  return (
    <footer className="px-4 pb-4 bg-yk-bg">
      <div className="max-w-7xl mx-auto border-t border-[var(--yk-border)] pt-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand + socials */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="font-display text-2xl font-bold text-yk-fg inline-block">yuki.</Link>
            <p className="text-yk-muted text-sm leading-relaxed max-w-[22ch] mt-3">
              Your judgment-free digital companion. One app for your whole life.
            </p>
            <div className="flex items-center gap-2 mt-5">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center border border-[var(--yk-border)] bg-yk-surface-2 text-yk-muted hover:text-[#7C3AED] hover:border-[#7C3AED]/40 hover:bg-yk-surface-3 transition-colors"
                >
                  <Icon size={16} weight="regular" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLS.map((col) => (
            <div key={col.heading}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-yk-faint mb-5">{col.heading}</p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-[13px] text-yk-muted hover:text-yk-fg transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-[var(--yk-border-soft)] pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-yk-faint text-xs">2026 Yuki. All rights reserved.</p>
          <p className="text-yk-muted text-xs">For the girlies, by the girlies.</p>
        </div>
      </div>
    </footer>
  );
}

// =============================================================================
// CONSENT POPUP
// =============================================================================

export function ConsentPopup() {
  const [visible, setVisible] = useState(false);
  const [understands, setUnderstands] = useState(false);
  const [agrees, setAgrees] = useState(false);

  useEffect(() => {
    try {
      const seen = localStorage.getItem("yuki-consent");
      if (!seen) setVisible(true);
    } catch {}
  }, []);

  function handleAccept() {
    if (!understands || !agrees) return;
    try { localStorage.setItem("yuki-consent", "1"); } catch {}
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-[101] flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="relative w-full max-w-lg rounded-2xl border border-[var(--yk-border)] p-8"
              style={{ background: "var(--yk-surface)" }}
            >
              {/* Close */}
              <button
                type="button"
                onClick={() => setVisible(false)}
                aria-label="Dismiss"
                className="absolute top-5 right-5 w-8 h-8 rounded-lg flex items-center justify-center text-yk-faint hover:text-yk-fg border border-[var(--yk-border)] bg-yk-surface-2 transition-colors"
              >
                <X size={14} weight="bold" />
              </button>

              {/* Icon */}
              <div className="w-11 h-11 rounded-2xl flex items-center justify-center mb-5" style={{ background: "rgba(124,58,237,0.12)", color: "#7C3AED" }}>
                <ShieldCheck size={22} weight="fill" />
              </div>

              <h2 className="font-display text-xl font-extrabold tracking-tight text-yk-fg mb-2">Before you continue</h2>
              <p className="text-yk-muted text-sm leading-relaxed mb-5">
                Yuki is a space to reflect, grow and keep moving forward — one conversation at a time. Through meaningful conversations and personalized experiences, Yuki supports your journey and provides continuity over time.
              </p>

              {/* Key points */}
              <ul className="space-y-2.5 mb-6">
                {[
                  "Yuki is intended for users aged 13 and above and is not a substitute for parents, guardians, therapists or healthcare professionals.",
                  "Yuki is an AI-powered companion. While we strive to provide thoughtful interactions, responses may occasionally be inaccurate or incomplete.",
                  "Information you choose to share may be stored and processed in accordance with our Privacy Policy to support personalization and progress tracking.",
                  "Yuki is not an emergency or crisis service. If you require urgent support, please contact local emergency services or a qualified professional.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-yk-muted text-[13px] leading-relaxed">
                    <span className="mt-0.5 shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-[#7C3AED]" style={{ background: "rgba(124,58,237,0.12)" }}>
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor"><circle cx="4" cy="4" r="2"/></svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              {/* Checkboxes */}
              <div className="space-y-3 mb-6">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={understands}
                    onChange={(e) => setUnderstands(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded accent-[#7C3AED] shrink-0 cursor-pointer"
                  />
                  <span className="text-sm text-yk-muted group-hover:text-yk-fg transition-colors leading-snug">
                    I understand how Yuki works
                  </span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={agrees}
                    onChange={(e) => setAgrees(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded accent-[#7C3AED] shrink-0 cursor-pointer"
                  />
                  <span className="text-sm text-yk-muted group-hover:text-yk-fg transition-colors leading-snug">
                    I agree to the{" "}
                    <Link href="/terms" className="text-[#7C3AED] hover:underline" onClick={() => setVisible(false)}>Terms of Service</Link>
                    {" "}and{" "}
                    <Link href="/privacy" className="text-[#7C3AED] hover:underline" onClick={() => setVisible(false)}>Privacy Policy</Link>
                  </span>
                </label>
              </div>

              <motion.button
                type="button"
                onClick={handleAccept}
                disabled={!understands || !agrees}
                whileHover={understands && agrees ? { scale: 1.02 } : {}}
                whileTap={understands && agrees ? { scale: 0.97 } : {}}
                transition={{ duration: 0.12 }}
                className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] disabled:opacity-40 disabled:cursor-not-allowed text-white py-3 rounded-lg text-sm font-semibold transition-colors"
              >
                Continue to Yuki
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// =============================================================================
// PAGE SHELL
// =============================================================================

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-sans text-yk-fg bg-yk-bg min-h-screen">
      <Navbar />
      <main className="pt-14">{children}</main>
      <Footer />
    </div>
  );
}

// =============================================================================
// PAGE HEADER (for sub-pages)
// =============================================================================

export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <section className="px-4 pt-16 pb-12 lg:pt-24 lg:pb-16 bg-yk-bg">
      <div className="max-w-7xl mx-auto">
        {eyebrow && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: E }}
            className="mb-5"
          >
            <Label>{eyebrow}</Label>
          </motion.div>
        )}
        <motion.h1
          className="font-display text-[clamp(2.6rem,6vw,5rem)] font-extrabold leading-[0.98] tracking-tight text-yk-fg mb-6 max-w-3xl"
          initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.08, ease: E }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            className="text-yk-muted text-base lg:text-lg leading-relaxed max-w-xl"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: E }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}

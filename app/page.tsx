"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Question,
  Smiley,
  GridFour,
  Star,
  Lightning,
  BookOpen,
  Heart,
  ShieldCheck,
  ListChecks,
} from "@phosphor-icons/react";
import {
  E,
  VP,
  fadeUp,
  kineticIn,
  cardIn,
  stagger,
  Label,
  PurpleBtn,
  GhostBtn,
  ArrowBtn,
  SparkleIcon,
  Navbar,
  Footer,
} from "./_components/site";

function MaskLine({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={`overflow-hidden pb-[0.08em] ${className}`}>
      <motion.span
        className="block"
        initial={reduce ? false : { y: "108%" }}
        whileInView={{ y: "0%" }}
        viewport={VP}
        transition={{ duration: 0.65, delay, ease: E }}
      >
        {children}
      </motion.span>
    </div>
  );
}

// =============================================================================
// FLOATING APP CARDS: the apps Yuki replaces
// =============================================================================

interface CardDef {
  name: string;
  sub: string;
  poster: string; // path in /public/posters
  // arc position (final, where the card lands)
  x: number; y: number; rotate: number; scale: number; z: number;
  // entry origin — the PREVIOUS card's resting spot, so each card slides out from behind it
  fromX: number; fromY: number; fromRotate: number;
  // timing
  delay: number;
  // idle float
  fa: number; fd: number;
}

// Header settles first (~0.8s). Then each card slides out from behind the previous one,
// with overlapping timing (~190ms beat) so the whole fan unfurls as one continuous motion.
const APP_CARDS: CardDef[] = [
  {
    name: "Focus", sub: "deep work",
    poster: "/posters/focus.png",
    x: -370, y: 48,  rotate: -18, scale: 0.92, z: 1,
    fromX: -470, fromY: 28, fromRotate: -22, // first card eases in from just off the left
    delay: 0.70, fa: 7, fd: 5.4,
  },
  {
    name: "Habit", sub: "small steps",
    poster: "/posters/habit.png",
    x: -245, y: 6,   rotate: -11, scale: 1.00, z: 2,
    fromX: -370, fromY: 48, fromRotate: -18, // from Focus
    delay: 1.00, fa: 9, fd: 4.9,
  },
  {
    name: "Journal", sub: "everything on your mind",
    poster: "/posters/journal.png",
    x: -120, y: -26, rotate: -4,  scale: 1.06, z: 3,
    fromX: -245, fromY: 6, fromRotate: -11, // from Habit
    delay: 1.30, fa: 5, fd: 5.7,
  },
  {
    name: "Mood", sub: "how are we feeling",
    poster: "/posters/mood.png",
    x: 0,    y: -46, rotate: 2,   scale: 1.16, z: 5,
    fromX: -120, fromY: -26, fromRotate: -4, // from Journal
    delay: 1.60, fa: 8, fd: 4.2,
  },
  {
    name: "Todo", sub: "one thing at a time",
    poster: "/posters/todo.png",
    x: 120,  y: -22, rotate: 9,   scale: 1.04, z: 3,
    fromX: 0, fromY: -46, fromRotate: 2, // from Mood
    delay: 1.90, fa: 7, fd: 5.1,
  },
  {
    name: "Calendar", sub: "plan without pressure",
    poster: "/posters/calendar.png",
    x: 245,  y: 10,  rotate: 14,  scale: 0.98, z: 2,
    fromX: 120, fromY: -22, fromRotate: 9, // from Todo
    delay: 2.20, fa: 6, fd: 4.8,
  },
  {
    name: "Finance", sub: "know where it goes",
    poster: "/posters/finance.png",
    x: 370,  y: 52,  rotate: 20,  scale: 0.90, z: 1,
    fromX: 245, fromY: 10, fromRotate: 14, // from Calendar
    delay: 2.50, fa: 5, fd: 5.7,
  },
];

// Individual floating app card
// 3-layer Motion pattern:
//   Layer 1 — arc position, arc scale, entrance (staggered spring, slow)
//   Layer 2 — hover zoom multiplier (fast spring, independent of stagger delay)
//   Layer 3 — idle drift (pauses when hovered)
interface AppCardProps {
  card: CardDef;
  reduce: boolean;
  isHovered: boolean;
  anyHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

// Poster dimensions: card body is 150x195 to match poster aspect ratio (~3:4)
function AppCard({ card, reduce, isHovered, anyHovered, onHoverStart, onHoverEnd }: AppCardProps) {
  return (
    // Layer 1: arc position + deal-in cascade
    // opacity-0 in className guarantees invisibility from first SSR paint (Motion will override at `delay`)
    <motion.div
      className="absolute left-1/2 top-1/2 opacity-0"
      style={{ marginLeft: -75, marginTop: -98, zIndex: isHovered ? 20 : card.z }}
      initial={reduce ? false : {
        // Each card starts tucked behind the PREVIOUS card (same spot, slightly smaller),
        // so it appears to slide out from underneath it.
        opacity: 0,
        x: card.fromX,
        y: card.fromY,
        scale: card.scale * 0.96,
        rotate: card.fromRotate,
      }}
      animate={{
        opacity: 1,
        x: card.x,
        y: card.y,
        scale: card.scale,
        rotate: card.rotate,
      }}
      transition={{
        // Smooth, low-bounce spring — the card glides out rather than snapping
        type: "spring",
        duration: 1.0,
        bounce: 0.08,
        delay: card.delay,
        // Opacity fades in gently while the card is still tucked behind the previous one,
        // so there is no sudden pop — by the time it clears, it is already fully opaque
        opacity: { type: "tween", duration: 0.55, ease: [0.23, 1, 0.32, 1], delay: card.delay },
      }}
      onHoverStart={onHoverStart}
      onHoverEnd={onHoverEnd}
    >
      {/* Layer 2: hover lift + straighten (counter-rotates Layer 1's arc tilt to 0) + sibling dim */}
      <motion.div
        animate={{
          scale: isHovered ? 1.34 : anyHovered ? 0.93 : 1,
          rotate: isHovered ? -card.rotate : 0, // cancels the arc tilt so the card stands upright
          y: isHovered ? -26 : 0,
          opacity: anyHovered && !isHovered ? 0.55 : 1,
        }}
        transition={{
          scale: { type: "spring", duration: 0.4, bounce: 0.22 },
          rotate: { type: "spring", duration: 0.4, bounce: 0.18 },
          y: { type: "spring", duration: 0.4, bounce: 0.18 },
          opacity: { duration: 0.18, ease: "easeOut" },
        }}
      >
        {/* Layer 3: idle drift — stops when hovered */}
        <motion.div
          animate={reduce || isHovered ? {} : {
            y: [0, -card.fa, 0],
            rotate: [0, 0.9, 0],
          }}
          transition={{
            duration: card.fd,
            repeat: Infinity,
            ease: "easeInOut",
            delay: card.delay + 0.8,
          }}
        >
          {/* Poster image */}
          <div
            className="w-[150px] h-[196px] rounded-2xl overflow-hidden select-none relative"
            style={{
              boxShadow: isHovered
                ? "0 36px 80px rgba(0,0,0,0.55), 0 0 0 1.5px rgba(255,255,255,0.06) inset"
                : "0 22px 56px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.04) inset",
              transition: "box-shadow 0.22s ease",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={card.poster}
              alt={card.name}
              draggable={false}
              className="block w-full h-full object-cover"
            />

            {/* Hover badge */}
            <motion.div
              className="absolute inset-x-0 bottom-0 flex items-end justify-center pb-2.5 pt-7 pointer-events-none"
              initial={false}
              animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 5 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              style={{
                background: "linear-gradient(to top, rgba(0,0,0,0.78) 50%, transparent 100%)",
              }}
            >
              <span className="text-[8px] font-bold tracking-[0.13em] uppercase text-white">
                replaced by Yuki
              </span>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

// =============================================================================
// Design tokens
// bg-[#131111]  page bg    bg-[#1E1C1C]  card surface
// bg-[#252323]  elevated   #7C3AED       Vivid Indigo
// #C084FC       label      #9E9A9A       muted
// =============================================================================

const TICKER = [
  "plan","reflect","act","reward yourself","small steps",
  "build momentum","journal daily","track your mood","set real goals",
  "plan","reflect","act","reward yourself","small steps",
  "build momentum","journal daily","track your mood","set real goals",
];

// =============================================================================
// 2. HERO
// layout: stacked — heading block full-width on top, card arc + folder below
// =============================================================================

const SPARKLES = [
  { top: "10%", left: "6%",  size: 11, color: "#7C3AED", opacity: 0.70, delay: 0.9 },
  { top:  "6%", left: "52%", size: 16, color: "#C084FC", opacity: 0.85, delay: 1.1 },
  { top: "20%", left: "80%", size: 10, color: "#7C3AED", opacity: 0.50, delay: 1.3 },
  { top: "50%", left: "88%", size: 13, color: "#C084FC", opacity: 0.60, delay: 1.0 },
  { top: "68%", left: "62%", size:  8, color: "#7C3AED", opacity: 0.40, delay: 1.2 },
] as const;

function Hero() {
  const reduce = useReducedMotion();
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section
      className="bg-yk-bg overflow-hidden relative flex flex-col hero-h"
      id="hero"
    >

      {/* Editorial gradient backdrop — single soft wash, refined opacity */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 80%, rgba(124,58,237,0.13) 0%, transparent 60%), radial-gradient(ellipse 80% 45% at 50% 0%, rgba(192,132,252,0.07) 0%, transparent 55%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 relative flex flex-col flex-1 w-full">

        {/* ── TOP: text block, centered ── */}
        <div className="pt-5 sm:pt-8 lg:pt-12 pb-6 sm:pb-10 max-w-3xl mx-auto text-center shrink-0">

          {/* Heading */}
          <motion.h1
            className="font-display text-[clamp(2.4rem,5.8vw,4.8rem)] font-extrabold leading-[0.98] tracking-tight text-yk-fg mb-4"
            initial={reduce ? false : { opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.06, ease: E }}
          >
            One place for all
            <br />
            the versions of you
          </motion.h1>

          {/* Subtext */}
          <motion.p
            className="text-yk-muted text-base mb-5 max-w-[40ch] mx-auto leading-relaxed"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: E }}
          >
            Built for people who are tired of constantly starting over
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="flex items-center justify-center gap-3"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: E }}
          >
            <PurpleBtn>Join waitlist</PurpleBtn>
            <GhostBtn href="/about">Why was Yuki created?</GhostBtn>
          </motion.div>
        </div>

        {/* ── BOTTOM: visual stage (card arc) ── */}
        {/* Heights match the visual size of the scaled card arc per breakpoint:
            mobile 0.42× → ~160px, sm 0.57× → ~217px, md 0.82× → ~312px, lg 1× → ~380px */}
        <div className="relative h-[170px] sm:h-[230px] md:h-[320px] lg:h-[390px] mt-0 overflow-visible">

          {/* Sparkle decorations — pulse in with spring */}
          {SPARKLES.map((s, i) => (
            <motion.div
              key={i}
              className="absolute pointer-events-none"
              style={{ top: s.top, left: s.left }}
              initial={reduce ? false : { opacity: 0, scale: 0.4 }}
              animate={{ opacity: s.opacity, scale: 1 }}
              transition={{
                scale: { type: "spring", duration: 0.7, bounce: 0.32, delay: s.delay },
                opacity: { duration: 0.4, ease: [0.23, 1, 0.32, 1], delay: s.delay },
              }}
            >
              <SparkleIcon size={s.size} style={{ color: s.color }} />
            </motion.div>
          ))}

          {/* Focused purple glow behind the card cluster */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 45% 55% at 50% 50%, rgba(124,58,237,0.18), transparent 70%)" }}
          />

          {/* Cards stage — top-aligned so transform-origin:center top scales downward */}
          <div className="absolute inset-0 flex items-start justify-center">
            <div className="cards-scale-wrapper relative w-[760px] h-[380px]">
              {/* Posters cascade out from center into arc */}
              {APP_CARDS.map((card) => (
                <AppCard
                  key={card.name}
                  card={card}
                  reduce={!!reduce}
                  isHovered={hoveredCard === card.name}
                  anyHovered={hoveredCard !== null}
                  onHoverStart={() => setHoveredCard(card.name)}
                  onHoverEnd={() => setHoveredCard(null)}
                />
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

// =============================================================================
// 3. MARQUEE
// =============================================================================

function MarqueeStrip() {
  const doubled = [...TICKER, ...TICKER];
  return (
    <div className="py-3 overflow-hidden border-y border-[var(--yk-border-soft)] bg-yk-surface">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center shrink-0">
            <span className="text-[11px] font-semibold tracking-[0.15em] uppercase px-5 text-yk-muted">{item}</span>
            <span style={{ color: "var(--yk-marquee-dot)" }}>·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// =============================================================================
// 4. FEATURES
// layout: uniform 3-col bento grid, icon + category + heading + body per card
// =============================================================================

const FEATURE_CARDS = [
  {
    icon: <Lightning size={18} weight="light" />,
    cat: "Track Habits",
    title: "Build routines that stick, your way.",
    body: "Flexible streaks that bend on the hard days instead of breaking.",
  },
  {
    icon: <ListChecks size={18} weight="light" />,
    cat: "Plan Tasks",
    title: "Stay on top of life without the overwhelm.",
    body: "Plan what matters today and let the rest wait. No guilt attached.",
  },
  {
    icon: <BookOpen size={18} weight="light" />,
    cat: "Reflect & Journal",
    title: "Capture your thoughts, moods, and wins.",
    body: "Brain dumps, reflections and small victories, all in one quiet place.",
  },
  {
    icon: <Star size={18} weight="light" />,
    cat: "Manage Finances",
    title: "Know where your money goes, stress-free.",
    body: "Budgets, expenses and savings in a view that finally makes sense.",
  },
  {
    icon: <Heart size={18} weight="light" />,
    cat: "Set Goals",
    title: "Turn intentions into progress you can see.",
    body: "Set what you're working toward and watch it move, slowly but surely.",
  },
  {
    icon: <GridFour size={18} weight="light" />,
    cat: "All-in-One",
    title: "Everything connected, nothing scattered.",
    body: "One login, one home. Your whole life finally lives together.",
  },
];

function Features() {
  const reduce = useReducedMotion();
  return (
    <section className="px-4 py-5 bg-yk-bg" id="features">
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <div className="py-16">
          <motion.h2
            className="font-display text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[1.0] tracking-tight text-yk-fg mb-4"
            variants={kineticIn} initial="hidden" whileInView="show" viewport={VP}
            transition={{ duration: 0.8, ease: E }}
          >
            Your life isn't scattered.<br />Your tools are.
          </motion.h2>
          <motion.p
            className="text-yk-muted text-base max-w-lg"
            variants={fadeUp} initial="hidden" whileInView="show" viewport={VP}
            transition={{ duration: 0.6, delay: 0.12, ease: E }}
          >
            Yuki replaces the chaos of multiple apps with one unified space designed around how you actually live, feel, and grow.
          </motion.p>
        </div>

        {/* Uniform 3-col grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pb-10"
          variants={stagger} initial="hidden" whileInView="show" viewport={VP}
        >
          {FEATURE_CARDS.map((card) => (
            <motion.div
              key={card.cat}
              variants={cardIn}
              whileHover={reduce ? {} : { y: -6, boxShadow: "0 24px 60px rgba(124,58,237,0.28)", transition: { duration: 0.18, ease: E } }}
              className="group bg-yk-surface hover:bg-[#7C3AED] rounded-2xl p-7 border border-[var(--yk-border)] hover:border-[#7C3AED] flex flex-col gap-3 cursor-default transition-colors duration-200"
            >
              {/* Icon badge — bg + icon both swap on hover so the icon stays visible on purple */}
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-200 bg-[rgba(124,58,237,0.10)] group-hover:bg-white/20 text-[#7C3AED] group-hover:text-white"
              >
                {card.icon}
              </div>

              {/* Category */}
              <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-[#7C3AED] group-hover:text-white/70 transition-colors duration-200">{card.cat}</p>

              {/* Heading */}
              <h3 className="font-display text-lg font-bold leading-[1.2] tracking-tight text-yk-fg group-hover:text-white transition-colors duration-200">{card.title}</h3>

              {/* Body */}
              <p className="text-yk-muted text-sm leading-relaxed group-hover:text-white/70 transition-colors duration-200">{card.body}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

// =============================================================================
// 5. FRAGMENTATION
// layout: full-width statement card, masked line reveal on heading
// =============================================================================

// Two orbit rings at different radii. Inner ring rotates clockwise (slower),
// outer ring counter-clockwise (faster apparent motion due to bigger arc).
const INNER_ORBIT = [
  { icon: <Lightning size={18} weight="fill" />, color: "#C084FC", bg: "rgba(192,132,252,0.18)" },
  { icon: <Heart size={18} weight="fill" />,     color: "#60A5FA", bg: "rgba(96,165,250,0.18)" },
  { icon: <Star size={18} weight="fill" />,      color: "#4ADE80", bg: "rgba(74,222,128,0.18)" },
];
const OUTER_ORBIT = [
  { icon: <BookOpen size={20} weight="fill" />,  color: "#FBBF24", bg: "rgba(251,191,36,0.18)" },
  { icon: <Smiley size={20} weight="fill" />,    color: "#F472B6", bg: "rgba(244,114,182,0.18)" },
  { icon: <ListChecks size={20} weight="fill" />,color: "#FB923C", bg: "rgba(251,146,60,0.18)" },
];

// Single icon in an orbit slot — counter-rotates the parent ring so it stays upright,
// with a gentle float bob.
function OrbitIcon({
  item,
  angle,
  radius,
  ringDuration,
  reverse,
  reduce,
  floatIndex,
  size = 48,
}: {
  item: { icon: React.ReactNode; color: string; bg: string };
  angle: number;
  radius: number;
  ringDuration: number;
  reverse: boolean;
  reduce: boolean;
  floatIndex: number;
  size?: number;
}) {
  const x = 50 + Math.cos(angle) * radius;
  const y = 50 + Math.sin(angle) * radius;
  return (
    <div
      className="absolute"
      style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
    >
      <motion.div
        // Counter-rotate so the icon stays upright while its parent ring spins.
        // Parent +360 (clockwise) → child -360; parent -360 (CCW) → child +360.
        animate={reduce ? {} : { rotate: reverse ? 360 : -360 }}
        transition={{ duration: ringDuration, repeat: Infinity, ease: "linear" }}
      >
        <motion.div
          className="rounded-2xl flex items-center justify-center shadow-lg backdrop-blur"
          style={{
            width: size,
            height: size,
            background: item.bg,
            color: item.color,
            boxShadow: `0 8px 24px ${item.bg}`,
          }}
          animate={reduce ? {} : { y: [0, -4, 0] }}
          transition={{ duration: 3 + floatIndex * 0.4, repeat: Infinity, ease: "easeInOut", delay: floatIndex * 0.25 }}
        >
          {item.icon}
        </motion.div>
      </motion.div>
    </div>
  );
}

function Fragmentation() {
  const reduce = useReducedMotion();
  const INNER_R = 30; // percent
  const OUTER_R = 46;
  const INNER_DUR = 28;
  const OUTER_DUR = 44;

  return (
    <section className="px-4 py-10 lg:py-14 bg-yk-bg overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Section header — eyebrow + headline, tightly stacked above the grid */}
        <motion.div
          className="text-center mb-8 lg:mb-10"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VP}
          transition={{ duration: 0.55, ease: E }}
        >
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C084FC] mb-3">
            Why Yuki
          </p>
          <h2 className="font-display text-[clamp(2.4rem,4.8vw,4rem)] font-extrabold tracking-tight text-yk-fg leading-[1.0]">
            Stop fragmenting yourself
          </h2>
        </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-12 items-center">

        {/* LEFT — Folder with two orbit rings (compact) */}
        <motion.div
          className="relative w-full aspect-square max-w-[320px] mx-auto"
          initial={reduce ? false : { opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={VP}
          transition={{ duration: 0.7, ease: E }}
        >
          {/* Soft halo */}
          <div
            className="absolute inset-[18%] rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 65%)" }}
          />

          {/* OUTER orbit guideline circle — visible dashed ring */}
          <div
            className="absolute pointer-events-none rounded-full border border-dashed"
            style={{
              top: `${50 - OUTER_R}%`, left: `${50 - OUTER_R}%`,
              width: `${OUTER_R * 2}%`, height: `${OUTER_R * 2}%`,
              borderColor: "rgba(124,58,237,0.35)",
            }}
          />

          {/* INNER orbit guideline circle — solid soft ring */}
          <div
            className="absolute pointer-events-none rounded-full border"
            style={{
              top: `${50 - INNER_R}%`, left: `${50 - INNER_R}%`,
              width: `${INNER_R * 2}%`, height: `${INNER_R * 2}%`,
              borderColor: "rgba(192,132,252,0.30)",
            }}
          />

          {/* OUTER ring — rotates clockwise, slower */}
          <motion.div
            className="absolute inset-0"
            animate={reduce ? {} : { rotate: 360 }}
            transition={{ duration: OUTER_DUR, repeat: Infinity, ease: "linear" }}
          >
            {OUTER_ORBIT.map((item, i) => (
              <OrbitIcon
                key={`outer-${i}`}
                item={item}
                angle={(i / OUTER_ORBIT.length) * Math.PI * 2 - Math.PI / 2}
                radius={OUTER_R}
                ringDuration={OUTER_DUR}
                reverse={false}
                reduce={!!reduce}
                floatIndex={i}
                size={52}
              />
            ))}
          </motion.div>

          {/* INNER ring — rotates counter-clockwise, faster */}
          <motion.div
            className="absolute inset-0"
            animate={reduce ? {} : { rotate: -360 }}
            transition={{ duration: INNER_DUR, repeat: Infinity, ease: "linear" }}
          >
            {INNER_ORBIT.map((item, i) => (
              <OrbitIcon
                key={`inner-${i}`}
                item={item}
                angle={(i / INNER_ORBIT.length) * Math.PI * 2 + Math.PI / 6}
                radius={INNER_R}
                ringDuration={INNER_DUR}
                reverse={true}
                reduce={!!reduce}
                floatIndex={i + 2}
                size={44}
              />
            ))}
          </motion.div>

          {/* Folder in center */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/posters/folder.png"
              alt="Yuki — one home for everything"
              draggable={false}
              className="w-[34%] h-auto object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.18)]"
            />
          </div>
        </motion.div>

        {/* RIGHT — sub-heading + body + buttons */}
        <motion.div className="flex flex-col gap-6" variants={stagger} initial="hidden" whileInView="show" viewport={VP}>
          <motion.h3
            variants={fadeUp}
            transition={{ duration: 0.6, ease: E }}
            className="font-display text-2xl md:text-3xl font-bold tracking-tight text-yk-fg leading-[1.15] max-w-[20ch]"
          >
            Everything you are, finally in one place.
          </motion.h3>
          <motion.p variants={fadeUp} transition={{ duration: 0.6, ease: E }} className="text-yk-muted text-[15px] leading-relaxed max-w-[54ch]">
            Your thoughts are in one app. Your routines in another. Your emotions somewhere you avoid looking at completely. Yuki brings everything back into one space that understands you as a whole person and not just a productivity project.
          </motion.p>
          <motion.p variants={fadeUp} transition={{ duration: 0.6, ease: E }} className="text-yk-muted text-[15px] leading-relaxed max-w-[54ch]">
            No more juggling ten apps to manage one life. One home for your habits, mood, journal, finances and goals — calm enough to come back to on the days you don&apos;t feel like coming back to anything.
          </motion.p>
          <motion.div variants={fadeUp} transition={{ duration: 0.55, ease: E }} className="flex flex-wrap items-center gap-3 mt-2">
            <PurpleBtn>Join waitlist</PurpleBtn>
            <GhostBtn href="/resources">View resources</GhostBtn>
          </motion.div>
        </motion.div>

      </div>
      </div>
    </section>
  );
}

// =============================================================================
// 6. CYCLE
// layout: horizontal accordion on desktop, stacked on mobile
// hover: focused card grows, siblings compress and fade body text
// =============================================================================

const CYCLE_CARDS = [
  {
    id: "setup",
    step: "01",
    icon: <Smiley size={22} weight="light" />,
    title: "Sign up & set your space",
    body: "Tell Yuki what matters to you, and we'll shape your home around it.",
  },
  {
    id: "add",
    step: "02",
    icon: <ListChecks size={22} weight="light" />,
    title: "Add your life",
    body: "Habits, tasks, journal, mood, finances and goals, all in one place.",
  },
  {
    id: "grow",
    step: "03",
    icon: <Lightning size={22} weight="light" />,
    title: "Grow with Yuki",
    body: "Watch your progress, mood, and goals come together over time.",
  },
];

// =============================================================================
// PHONE MOCKUP
// Phone frame playing the looping app preview video at /public/phone-preview.mp4
// =============================================================================

function GoalBoardMockup() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="mx-auto select-none"
      style={{ width: 300 }}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: E }}
    >
      {/* Phone shell */}
      <div
        className="rounded-[44px] overflow-hidden"
        style={{
          background: "#141414",
          padding: 8,
          boxShadow: [
            "0 0 0 1px rgba(255,255,255,0.07)",
            "0 0 0 5px rgba(255,255,255,0.02)",
            "0 52px 100px rgba(0,0,0,0.7)",
          ].join(", "),
        }}
      >
        {/* Screen — video fills the entire screen area, 9:19.5 phone ratio */}
        <div className="relative rounded-[38px] overflow-hidden aspect-[9/19.5]" style={{ background: "#0e0e10" }}>
          <video
            src="/phone-preview.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-contain"
          />

          {/* Subtle home indicator overlay so it still reads as a phone */}
          <div className="absolute bottom-2 left-0 right-0 flex justify-center pointer-events-none">
            <div className="w-20 h-[3px] rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.35)" }} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Cycle() {
  const reduce = useReducedMotion();

  return (
    <section className="px-4 py-5 bg-yk-bg" id="how-it-works">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center py-16">

          {/* LEFT: heading + text + stacked step cards */}
          <div className="flex flex-col gap-6">
            <div>
              <motion.h2
                className="font-display text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[1.0] tracking-tight text-yk-fg mb-4"
                variants={kineticIn} initial="hidden" whileInView="show" viewport={VP} transition={{ duration: 0.8, ease: E }}
              >
                Getting started with Yuki is simple
              </motion.h2>
              <motion.p
                className="text-yk-muted text-base max-w-sm"
                variants={fadeUp} initial="hidden" whileInView="show" viewport={VP} transition={{ duration: 0.6, delay: 0.14, ease: E }}
              >
                Three small steps to bring your habits, tasks, mood, journal and goals into one calm space.
              </motion.p>
            </div>

            {/* Stacked bento step cards */}
            <motion.div
              className="flex flex-col gap-3"
              variants={stagger} initial="hidden" whileInView="show" viewport={VP}
            >
              {CYCLE_CARDS.map((card) => (
                <motion.div
                  key={card.id}
                  variants={cardIn}
                  whileHover={reduce ? {} : { y: -3, transition: { duration: 0.18, ease: E } }}
                  className="bg-yk-surface rounded-2xl p-6 border border-[var(--yk-border)] flex items-start gap-5 cursor-default"
                >
                  <div className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center bg-[rgba(124,58,237,0.10)] text-[#7C3AED]">
                    {card.icon}
                  </div>
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.18em] mb-1 text-yk-fg opacity-30">{card.step}</p>
                    <h3 className="font-display text-base font-bold text-yk-fg mb-1">{card.title}</h3>
                    <p className="text-yk-muted text-sm leading-relaxed">{card.body}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: phone mockup */}
          <div className="flex justify-center lg:justify-end">
            <GoalBoardMockup />
          </div>

        </div>
      </div>
    </section>
  );
}

// =============================================================================
// 7. WHY
// layout: large anchor card + two satellite cards
// =============================================================================

function Why() {
  const reduce = useReducedMotion();
  return (
    <section className="px-4 py-5 bg-yk-bg">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={VP} transition={{ duration: 0.7, ease: E }}
            className="bg-yk-surface rounded-2xl p-8 border border-[var(--yk-border)] flex flex-col gap-4">
            <motion.h2 className="font-display text-[clamp(2.5rem,4.5vw,3.8rem)] font-extrabold leading-[1.0] tracking-tight text-yk-fg"
              variants={kineticIn} initial="hidden" whileInView="show" viewport={VP} transition={{ duration: 0.8, ease: E }}>
              One app instead<br />of six
            </motion.h2>
            <motion.p className="text-yk-muted text-base leading-relaxed"
              variants={fadeUp} initial="hidden" whileInView="show" viewport={VP} transition={{ duration: 0.65, delay: 0.1, ease: E }}>
              Most people aren't overwhelmed because they're lazy. They're overwhelmed because their thoughts, routines, emotions and goals are scattered across too many places. Yuki brings everything together into one space that feels calm, connected and easier to come back to.
            </motion.p>
          </motion.div>

          <motion.div className="flex flex-col gap-3" variants={stagger} initial="hidden" whileInView="show" viewport={VP}>
            <motion.div variants={cardIn} whileHover={reduce ? {} : { y: -4, transition: { duration: 0.18, ease: E } }}
              className="bg-yk-surface rounded-2xl p-8 border border-[var(--yk-border)] flex flex-col gap-4">
              <div className="text-[#7C3AED]"><GridFour size={20} weight="fill" /></div>
              <div>
                <h3 className="font-display text-2xl font-bold text-yk-fg mb-2">A space that grows with you, judgment free</h3>
                <p className="text-yk-muted text-sm leading-relaxed">Write what you want. Track your moods honestly. Build habits at your own pace. Yuki is here for your productive days, your messy days and the days you don't really know how to explain yet.</p>
              </div>
            </motion.div>
            <motion.div variants={cardIn} whileHover={reduce ? {} : { y: -4, transition: { duration: 0.18, ease: E } }}
              className="bg-yk-surface rounded-2xl p-8 border border-[var(--yk-border)] flex flex-col gap-4">
              <div className="text-[#7C3AED]"><Lightning size={20} weight="light" /></div>
              <div>
                <h3 className="font-display text-2xl font-bold text-yk-fg mb-2">Rewards that feel personal</h3>
                <p className="text-yk-muted text-sm leading-relaxed">Decide what you're working towards. Choose your own rewards. Set how many points they're worth. Yuki makes progress feel motivating in a way that actually means something to you.</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// 8. (social proof removed)
// =============================================================================

// =============================================================================
// 9. CTA
// =============================================================================

function JoinCTA() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const reduce = useReducedMotion();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setTimeout(() => setStatus("done"), 1200);
  }

  return (
    <section className="px-4 py-5 pb-4 bg-yk-bg" id="join-waitlist">
      <div className="max-w-7xl mx-auto">
        <div className="bg-yk-surface rounded-2xl border border-[var(--yk-border)] p-8 text-center relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[220px] bg-[#7C3AED]/20 blur-[90px] rounded-full pointer-events-none"
            animate={reduce ? {} : { opacity: [0.5, 0.85, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} />
          <div className="relative z-10">
            <motion.div initial={reduce ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={VP} transition={{ duration: 0.5, ease: E }}>
              <p className="text-[11px] font-semibold tracking-[0.15em] uppercase mb-1" style={{ color: "#C084FC" }}>Join the waitlist</p>
            </motion.div>
            <motion.h2
              className="font-display text-[clamp(2.4rem,5.5vw,4.5rem)] font-extrabold leading-[1.0] tracking-tight text-yk-fg mb-1"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VP}
              transition={{ duration: 0.65, ease: E }}
            >
              Ready to stop<br />fragmenting your life?
            </motion.h2>

            {/* Cat mascot below heading */}
            <motion.div
              className="flex justify-center mb-1"
              initial={reduce ? false : { opacity: 0, y: 10, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={VP}
              transition={{ duration: 0.55, delay: 0.12, ease: E }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/cat.png" alt="Yuki cat" draggable={false} className="h-28 w-auto object-contain select-none" />
            </motion.div>

            <motion.p className="text-yk-muted text-lg leading-relaxed mb-4 max-w-lg mx-auto"
              variants={fadeUp} initial="hidden" whileInView="show" viewport={VP} transition={{ duration: 0.6, delay: 0.2, ease: E }}>
              Your thoughts, emotions, routines and progress were never meant to live in separate places. Yuki brings them together into one calm space you can return to on both good days and difficult ones.
            </motion.p>
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={VP} transition={{ duration: 0.6, delay: 0.3, ease: E }}>
              {status === "done" ? (
                <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: E }}
                  className="inline-flex items-center gap-2 bg-yk-surface-2 border border-[var(--yk-border)] rounded-xl px-8 py-4">
                  <ShieldCheck size={18} weight="fill" className="text-[#7C3AED]" />
                  <span className="text-sm font-medium text-yk-fg">You're on the list. We'll be in touch.</span>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <label htmlFor="email-input" className="sr-only">Email address</label>
                  <input id="email-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com" required
                    className="flex-1 bg-yk-surface-2 rounded-lg px-5 py-3.5 text-sm text-yk-fg outline-none border border-[var(--yk-border-strong)] focus:border-[#7C3AED]/60 transition-colors placeholder:text-[var(--yk-placeholder)]" />
                  <motion.button type="submit" disabled={status === "loading"}
                    whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.15 }}
                    className="bg-[#7C3AED] hover:bg-[#6D28D9] disabled:opacity-60 text-white px-7 py-3.5 rounded-lg text-sm font-semibold whitespace-nowrap">
                    {status === "loading" ? "Joining..." : "Join waitlist"}
                  </motion.button>
                </form>
              )}
              <p className="text-yk-faint text-xs mt-4">No spam. Unsubscribe anytime.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// ROOT
// =============================================================================

export default function Page() {
  return (
    <div className="font-sans text-yk-fg bg-yk-bg min-h-screen">
      <Navbar />
      <main className="pt-14">
        <Hero />
        <MarqueeStrip />
        <Features />
        <Fragmentation />
        <Cycle />
        <Why />
        <JoinCTA />
        <Footer />
      </main>
    </div>
  );
}

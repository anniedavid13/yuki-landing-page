"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  E,
  VP,
  fadeUp,
  kineticIn,
  stagger,
  PageShell,
  PageHeader,
  PurpleBtn,
  ArrowBtn,
} from "../_components/site";

const ABOUT_SECTIONS = [
  {
    eyebrow: "Our belief",
    title: "Becoming a better version of yourself shouldn't cost your peace of mind.",
    body: [
      "Yuki was created from a simple belief: becoming a better version of yourself shouldn't come at the cost of your peace of mind.",
      "In a world of endless notifications, information overload and constant pressure to be more productive, it's hard to stay consistent, manage your emotions and make sense of everything around you. Countless apps focus on productivity tools and task management but very few focus on the person behind those goals.",
    ],
  },
  {
    eyebrow: "What Yuki is",
    title: "A wellness and productivity companion, built for the journey.",
    body: [
      "Yuki is an AI-powered wellness and productivity companion designed to support you through the everyday challenges of life while helping you grow into the person you aspire to become.",
      "Rather than focusing solely on outcomes, Yuki focuses on the journey, understanding that meaningful progress is built through small, consistent daily habits and the support that sustains them.",
    ],
  },
  {
    eyebrow: "What Yuki does",
    title: "Habits, emotions, journaling and reflection — together in one space.",
    body: [
      "Yuki brings together habit tracking, emotional wellbeing, journaling and self-reflection into a single, seamless experience.",
      "It gives you a space to organize your thoughts, track your goals, build routines, reflect on your emotions and develop a deeper understanding of yourself over time.",
      "Whether you're working toward a long-term goal, trying to build healthier habits, navigating a difficult phase of life or simply looking for a space to express yourself freely — Yuki is designed to support you throughout.",
    ],
  },
  {
    eyebrow: "How Yuki supports you",
    title: "Less of a task list. More of a daily check-in.",
    body: [
      "As you continue your journey, Yuki learns from your interactions, remembers important details, recognizes patterns and offers personalized mental wellness support that deepens over time.",
      "Instead of being something you open only to complete a task, Yuki is designed to become a consistent daily check-in that understands your experiences, challenges and aspirations.",
    ],
  },
  {
    eyebrow: "What Yuki stands for",
    title: "Progress isn't linear, and that's okay.",
    body: [
      "Yuki is built around the idea that progress is not linear. Some days you'll feel productive. Some days will feel difficult. Some days will simply require a little kindness.",
      "Instead of making you feel guilty for falling behind, Yuki encourages you to keep moving forward at your own pace, on your own terms.",
      "We believe growth is about more than just achieving goals. It's about becoming more self-aware, resilient and emotionally healthy, each passing day.",
    ],
  },
  {
    eyebrow: "Our vision",
    title: "Less app. More companion.",
    body: [
      "Our vision is to create something that feels less like another app on your phone and more like a personal growth companion you can always come back to.",
      "A space you can return to whenever your mind feels full, whenever you have something to celebrate, something to process or something you don't want to carry alone.",
      "Because growth is not just about reaching a destination. It's about feeling supported every step of the way.",
    ],
  },
];

export default function AboutPage() {
  const reduce = useReducedMotion();
  return (
    <PageShell>
      <PageHeader
        eyebrow="About yuki"
        title="A quieter place to keep becoming yourself."
        subtitle="Yuki is the companion we wished we had — for the days you're crushing it, the days you're crumbling, and every ordinary one in between."
      />

      {/* Six story sections, each with its own eyebrow + title + body */}
      <section className="px-4 pb-16 lg:pb-24 bg-yk-bg">
        <div className="max-w-7xl mx-auto flex flex-col gap-16 lg:gap-24">
          {ABOUT_SECTIONS.map((s, i) => {
            const isEven = i % 2 === 0;
            return (
              <motion.article
                key={s.eyebrow}
                className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-16 items-start"
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VP}
                transition={{ duration: 0.65, ease: E }}
              >
                {/* Left column — eyebrow + numbered marker */}
                <div className={`${isEven ? "" : "lg:order-2"}`}>
                  <p className="font-mono text-[11px] text-yk-faint mb-3">{String(i + 1).padStart(2, "0")} / {String(ABOUT_SECTIONS.length).padStart(2, "0")}</p>
                  <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#7C3AED] mb-4">{s.eyebrow}</p>
                  <h2 className="font-display text-[clamp(1.8rem,3vw,2.5rem)] font-extrabold leading-[1.05] tracking-tight text-yk-fg max-w-md">
                    {s.title}
                  </h2>
                </div>

                {/* Right column — body paragraphs */}
                <motion.div
                  className={`space-y-5 text-yk-muted text-[15px] leading-relaxed max-w-[62ch] ${isEven ? "" : "lg:order-1 lg:text-right lg:ml-auto"}`}
                  variants={stagger} initial="hidden" whileInView="show" viewport={VP}
                >
                  {s.body.map((p, j) => (
                    <motion.p key={j} variants={fadeUp} transition={{ duration: 0.55, ease: E }}>{p}</motion.p>
                  ))}
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-4 py-12 lg:py-20 bg-yk-bg">
        <div className="max-w-7xl mx-auto">
          <div className="bg-yk-surface rounded-2xl border border-[var(--yk-border)] p-10 lg:p-14 flex flex-col md:flex-row items-start md:items-center gap-8 justify-between">
            <div className="max-w-md">
              <motion.h3
                className="font-display text-2xl md:text-3xl font-bold tracking-tight text-yk-fg mb-2"
                variants={kineticIn} initial="hidden" whileInView="show" viewport={VP}
                transition={{ duration: 0.6, ease: E }}
              >
                Curious about the people behind it?
              </motion.h3>
              <p className="text-yk-muted text-sm leading-relaxed">
                Three friends building the thing we wished we had. Read what each of us is here for.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <PurpleBtn href="/girlies">Meet the founders</PurpleBtn>
              <ArrowBtn href="/resources">Browse resources</ArrowBtn>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

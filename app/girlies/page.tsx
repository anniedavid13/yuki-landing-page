"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  E,
  VP,
  fadeUp,
  stagger,
  PageShell,
  PageHeader,
  PurpleBtn,
} from "../_components/site";

interface FounderNote {
  name: string;
  initial: string;
  accent: string;
  accentSoft: string;
  hook: string;
  body: string[];
  imgSrc: string;
}

const FOUNDER_NOTES: FounderNote[] = [
  {
    name: "Annie",
    initial: "A",
    accent: "#C084FC",
    accentSoft: "rgba(192,132,252,0.16)",
    imgSrc: "/founders/annie.png",
    hook: "I still don't fully know what I'm doing — and I'm starting to think that's okay.",
    body: [
      "Hi, I'm Annie.",
      "And honestly? I still don't fully know what I'm doing and I'm starting to think that's okay.",
      "I was constantly trying to become a better version of myself but never knowing where to start. Some days felt fine. Other days, life quietly moved ahead without me.",
      "My mind felt cluttered — too many thoughts, too much noise. Days would disappear into endless scrolling, overthinking and burnout, followed by that familiar feeling that I should be doing more.",
      "So I kept coming back to one question: what if we could build something that made things feel a little lighter?",
      "Something gentle. Something comforting. Something that helps you find your way back to yourself one small step at a time. Something that gives you that little spark without leaving you feeling emptier afterwards.",
      "And that is how Yuki started.",
      "We're still learning, still building, still figuring things out as we go. But maybe that's okay. And we hope you'll grow with us.",
    ],
  },
  {
    name: "Mudita",
    initial: "M",
    accent: "#FB923C",
    accentSoft: "rgba(251,146,60,0.16)",
    imgSrc: "/founders/mudita.png",
    hook: "Having goals isn't enough. You need clarity, consistency, and something that keeps you moving when motivation fades.",
    body: [
      "Hi, I'm Mudita.",
      "I've always had big dreams — the kind that fill notebooks, plans and endless to-do lists.",
      "But somewhere between planning and actually doing, life started to feel overwhelming. There never seemed to be enough time. And I slowly realized that having goals isn't enough.",
      "You need clarity. You need consistency. And sometimes you need something that helps you keep moving forward when motivation fades and habits slip.",
      "That realization led to a simple question: what if we could build something that helps people take control of their lives, one day at a time?",
      "Something that turns chaos into direction and goals into achievable daily habits.",
      "That's how Yuki began — three friends building something we wished we had ourselves. Not just another productivity app, but a companion that helps you stay focused, build better habits and make steady progress toward the life you're trying to create.",
      "Because growth isn't about being perfect. It's about showing up one small step at a time.",
    ],
  },
  {
    name: "Anannya",
    initial: "An",
    accent: "#60A5FA",
    accentSoft: "rgba(96,165,250,0.16)",
    imgSrc: "/founders/anannya2.jpeg",
    hook: "Not everyone has a safe space for self-reflection they can return to every single day. So we built one.",
    body: [
      "Hi, I'm Anannya.",
      "Somewhere between being a kid who thought life would eventually make sense and an adult trying to hold everything together, I realized how exhausting it is to constantly keep up.",
      "At this age, decisions stop being small. They become about careers, relationships, mental health, identity and the kind of life you're trying to build. And sometimes it all becomes so overwhelming that your brain just gives up on the little things.",
      "What helped me most was having someone who would listen to every scattered thought, every late-night anxiety spiral.",
      "Then we realized: not everyone has that. Not everyone has a safe space for self-reflection they can return to every single day. Not everyone has someone who gently helps them find their way back when life gets messy.",
      "And so, we built Yuki.",
      "A companion that stays with you through the chaos — one that understands you and helps you move forward without making you feel guilty for falling behind.",
      "We don't think people need another app that pressures them into becoming a \"better version\" of themselves. We think they need something kinder. Something a little more human.",
    ],
  },
];

export default function GirliesPage() {
  const reduce = useReducedMotion();
  return (
    <PageShell>
      <PageHeader
        eyebrow="From the girlies"
        title="Three friends, one quiet rebellion against productivity guilt."
        subtitle="We didn't set out to build a startup. We just kept wishing for something gentler — so we made it ourselves. Here's why."
      />

      {/* Three founder notes — alternating layout for editorial feel */}
      <section className="px-4 pb-16 lg:pb-24 bg-yk-bg">
        <div className="max-w-7xl mx-auto flex flex-col gap-20 lg:gap-32">
          {FOUNDER_NOTES.map((note) => (
              <motion.article
                key={note.name}
                className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-10 lg:gap-16 items-start text-center lg:text-left"
                initial={reduce ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VP}
                transition={{ duration: 0.7, ease: E }}
              >
                {/* Left — photo + name + hook quote */}
                <div>
                  {/* Founder photo — tall rectangle */}
                  <div
                    className="w-full rounded-2xl overflow-hidden mb-6 border-2 mx-auto lg:mx-0"
                    style={{ borderColor: note.accentSoft, aspectRatio: "4/5", maxWidth: 280 }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={note.imgSrc}
                      alt={note.name}
                      className="w-full h-full object-cover object-top"
                      draggable={false}
                    />
                  </div>
                  <div className="mb-6">
                    <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-yk-faint mb-1">Founder&apos;s note</p>
                    <p className="font-display text-2xl font-bold tracking-tight text-yk-fg">{note.name}</p>
                  </div>

                  {/* Pull-quote */}
                  <blockquote
                    className="font-display text-lg md:text-xl font-bold leading-[1.3] tracking-tight italic border-l-4 lg:border-l-4 border-l-0 border-t-4 lg:border-t-0 pl-0 lg:pl-5 pt-4 lg:pt-0"
                    style={{ borderColor: note.accent, color: "var(--yk-fg)" }}
                  >
                    &ldquo;{note.hook}&rdquo;
                  </blockquote>
                </div>

                {/* Right — full note */}
                <motion.div
                  className="space-y-5 text-yk-muted text-[15px] leading-relaxed max-w-[64ch] mx-auto lg:mx-0"
                  variants={stagger} initial="hidden" whileInView="show" viewport={VP}
                >
                  {note.body.map((p, j) => (
                    <motion.p
                      key={j}
                      variants={fadeUp}
                      transition={{ duration: 0.55, ease: E }}
                      className={j === 0 ? "text-yk-fg font-medium text-base" : ""}
                    >
                      {p}
                    </motion.p>
                  ))}
                </motion.div>
              </motion.article>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-4 py-16 lg:py-24 bg-yk-bg">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.05] tracking-tight text-yk-fg mb-4"
            variants={fadeUp} initial="hidden" whileInView="show" viewport={VP}
            transition={{ duration: 0.6, ease: E }}
          >
            Grow with us.
          </motion.h2>
          <motion.p
            className="text-yk-muted text-base leading-relaxed max-w-lg mx-auto mb-8"
            variants={fadeUp} initial="hidden" whileInView="show" viewport={VP}
            transition={{ duration: 0.6, delay: 0.1, ease: E }}
          >
            We're still building, still figuring things out, still asking the same quiet questions you are. If any of this sounds like you, we'd love to have you along.
          </motion.p>
          <div className="flex items-center gap-3 justify-center">
            <PurpleBtn>Join the waitlist</PurpleBtn>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

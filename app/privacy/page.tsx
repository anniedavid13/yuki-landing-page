"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  E,
  PageShell,
  PageHeader,
} from "../_components/site";

const SECTIONS = [
  {
    id: "introduction",
    title: "Introduction",
    body: [
      "Welcome to Yuki. Yuki is a companion platform that uses artificial intelligence and advanced language models to support reflection, personal growth, habit building and meaningful conversations.",
      "This Privacy Policy explains how we collect, use, store and protect your information when you use Yuki. By creating an account or using Yuki, you agree to the practices described in this Privacy Policy.",
    ],
  },
  {
    id: "what-we-collect",
    title: "1. Information we collect",
    body: [
      "Account Information: When you create an account, we may collect your name or display name, email address, login credentials, and profile information you choose to provide.",
      "Information you share with Yuki: To provide a personalized experience, Yuki may collect and store information you choose to share, including conversations and messages, journal entries and reflections, mood check-ins, habits and goals, progress tracking information, personal preferences, interests and experiences, and other information voluntarily shared during interactions.",
      "Automatically collected information: We may automatically collect certain technical information including device information, browser and operating system information, usage analytics, performance and error logs, and session activity.",
    ],
  },
  {
    id: "how-we-use",
    title: "2. How we use your information",
    body: [
      "We use information collected through Yuki to provide and operate the service, generate personalized responses and experiences, maintain continuity across conversations, support memory and personalization features, track habits, goals and progress, generate insights and summaries, improve product functionality and user experience, monitor service performance and reliability, maintain platform security and prevent misuse, and comply with legal obligations.",
    ],
  },
  {
    id: "memory-personalization",
    title: "3. Conversations, memory and personalization",
    body: [
      "One of Yuki's core features is the ability to maintain context over time. Yuki may retain information you choose to share in order to provide continuity, personalization and progress tracking across conversations.",
      "Users may request that certain information no longer be used for personalization purposes. However, removing information from personalization does not necessarily remove it from historical conversation records. Yuki maintains a continuous conversation history to support context and continuity throughout the user experience.",
    ],
  },
  {
    id: "mood-tracking",
    title: "4. Mood tracking and insights",
    body: [
      "Yuki may generate emotional insights, trends or summaries based on information directly provided by users, mood check-ins, journal entries, and patterns identified through interactions with the service.",
      "These insights are intended to support reflection and self-awareness and should not be considered medical, psychological or diagnostic assessments.",
    ],
  },
  {
    id: "ai-processing",
    title: "5. AI processing",
    body: [
      "Yuki uses artificial intelligence and advanced language models to generate responses and personalized experiences. During certain stages of development, testing or operation, user inputs may be processed by third-party AI service providers to generate responses and improve the functionality of Yuki.",
      "While we strive to provide thoughtful and relevant interactions, AI-generated responses may occasionally be inaccurate, incomplete or not fully reflect a user's situation.",
    ],
  },
  {
    id: "safety-monitoring",
    title: "6. Safety monitoring",
    body: [
      "Human team members do not routinely review private conversations. However, in limited circumstances, conversations may be reviewed by authorized team members when there are indications of self-harm, suicide risk, threats of violence, serious safety concerns, or legal obligations requiring review. Access is restricted and undertaken solely for safety, legal or operational purposes.",
      "Yuki is not an emergency or crisis service and cannot provide immediate assistance or contact emergency responders on a user's behalf.",
    ],
  },
  {
    id: "sharing",
    title: "7. Sharing of information",
    body: [
      "We do not sell personal information to advertisers or third parties. We may share information with trusted service providers that assist in operating Yuki, including cloud hosting providers, analytics providers, security and infrastructure providers, and AI service providers used during development or operation.",
      "Information may also be disclosed when required by law, legal process or to protect the safety, rights or security of users, Yuki or others.",
    ],
  },
  {
    id: "retention",
    title: "8. Data retention",
    body: [
      "Yuki stores user information, conversations, journals, habits, memories and related data while an account remains active. We retain information only for as long as necessary to provide the service, maintain security, comply with legal obligations and support legitimate operational requirements.",
    ],
  },
  {
    id: "deletion",
    title: "9. Account deletion",
    body: [
      "Users may request deletion of their account at any time. Upon account deletion, associated personal data will be deleted or anonymized within a reasonable period of time, except where retention is required by law or for legitimate security and operational purposes. Once deleted, certain information may not be recoverable.",
    ],
  },
  {
    id: "security",
    title: "10. Security",
    body: [
      "We take reasonable technical and organizational measures to protect user information from unauthorized access, disclosure, alteration or destruction. Access to user data is restricted to authorized personnel and service providers who require access to perform specific functions.",
      "While we strive to protect your information, no method of storage or transmission can be guaranteed to be completely secure.",
    ],
  },
  {
    id: "children",
    title: "11. Children's privacy",
    body: [
      "Yuki is intended for users who are at least 13 years old. We do not knowingly collect personal information from children under the age of 13. If we become aware that a child under 13 has created an account, we may take steps to remove the account and associated information.",
    ],
  },
  {
    id: "changes",
    title: "12. Changes to this policy",
    body: [
      "We may update this Privacy Policy from time to time. When material changes are made, we will update the effective date and provide notice where appropriate. Continued use of Yuki after changes become effective constitutes acceptance of the updated Privacy Policy.",
    ],
  },
  {
    id: "contact",
    title: "13. Contact",
    body: [
      "If you have questions about this Privacy Policy or your information, please contact us at privacy@getyuki.app. We read every email and reply.",
    ],
  },
];

export default function PrivacyPage() {
  const reduce = useReducedMotion();
  return (
    <PageShell>
      <PageHeader
        eyebrow="Privacy policy"
        title="Your information, handled with care."
        subtitle="Effective date: May 2026. This policy explains how we collect, use, store and protect your information when you use Yuki."
      />

      <section className="px-4 pb-20 lg:pb-28 bg-yk-bg">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10 lg:gap-16 items-start">

          {/* Sticky TOC — hidden on mobile */}
          <aside className="hidden lg:block lg:sticky lg:top-24">
            <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-yk-faint mb-4">on this page</p>
            <ul className="space-y-2.5">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-[13px] text-yk-muted hover:text-yk-fg transition-colors">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          {/* Body */}
          <article className="max-w-[68ch]">
            {SECTIONS.map((s, i) => (
              <motion.div
                key={s.id}
                id={s.id}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.02, ease: E }}
                className="mb-12 scroll-mt-24"
              >
                <h2 className="font-display text-2xl md:text-[1.75rem] font-bold tracking-tight text-yk-fg mb-4">{s.title}</h2>
                <div className="space-y-4">
                  {s.body.map((p, j) => (
                    <p key={j} className="text-yk-muted text-[15px] leading-relaxed">{p}</p>
                  ))}
                </div>
              </motion.div>
            ))}
          </article>
        </div>
      </section>
    </PageShell>
  );
}

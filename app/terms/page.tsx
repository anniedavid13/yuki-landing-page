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
      "Welcome to Yuki. Yuki uses artificial intelligence and advanced language models to generate responses and personalized experiences. It is designed to support reflection, personal growth, habit building and meaningful conversation.",
      "These Terms of Use govern your access to and use of Yuki. By creating an account or using Yuki, you agree to these Terms. If you do not agree, you may not use the service.",
    ],
  },
  {
    id: "eligibility",
    title: "1. Eligibility",
    body: [
      "You must be at least 13 years old to use Yuki. By using Yuki, you represent that you meet this requirement.",
    ],
  },
  {
    id: "description",
    title: "2. Description of service",
    body: [
      "Yuki provides an AI-powered conversational experience that may include personal reflection and journaling support, habit tracking and goal tracking, mood tracking and emotional check-ins, and personalized conversations and insights.",
      "Yuki is provided for informational, reflective and personal development purposes only.",
    ],
  },
  {
    id: "not-professional-advice",
    title: "3. Not professional advice",
    body: [
      "Yuki does not provide and should not be relied upon for medical advice, psychological or psychiatric advice, therapy or counselling, legal advice, financial advice, or emergency or crisis support.",
      "Nothing provided by Yuki should be interpreted as professional guidance or diagnosis. You are solely responsible for your own decisions and actions.",
    ],
  },
  {
    id: "ai-content",
    title: "4. AI-generated content",
    body: [
      "Yuki uses artificial intelligence and advanced language models to generate responses and personalized experiences. AI-generated content may be inaccurate, incomplete or not fully reflect your situation.",
      "You acknowledge that responses are generated automatically and should not be treated as authoritative or definitive.",
    ],
  },
  {
    id: "your-account",
    title: "5. Your account",
    body: [
      "You are responsible for maintaining the confidentiality of your account credentials. You agree to provide accurate information when creating your account.",
      "We reserve the right to suspend or terminate accounts if you violate these Terms, misuse the service, engage in harmful, abusive or illegal behaviour, or attempt to disrupt or exploit the system.",
    ],
  },
  {
    id: "your-content",
    title: "6. Your content",
    body: [
      "You retain ownership of any content you create, submit or share within Yuki, including conversations, journals, reflections, mood entries and other inputs.",
      "By using Yuki, you grant us a limited, non-exclusive license to store, process and use your content solely for the purpose of operating the service, providing personalized experiences, maintaining continuity across conversations, and improving functionality and performance of Yuki.",
    ],
  },
  {
    id: "acceptable-use",
    title: "7. Acceptable use",
    body: [
      "You agree not to use Yuki for illegal or harmful purposes, attempt to reverse engineer or exploit the system, upload malicious, abusive or harmful content, harass, threaten or abuse the service or other users, or attempt to bypass safety systems.",
      "We reserve the right to take appropriate action, including account suspension or termination, in case of misuse.",
    ],
  },
  {
    id: "service-availability",
    title: "8. Service availability",
    body: [
      "We do not guarantee that Yuki will always be available, uninterrupted or error-free. We may modify, suspend or discontinue any part of the service at any time.",
    ],
  },
  {
    id: "liability",
    title: "9. Limitation of liability",
    body: [
      "To the fullest extent permitted by law, Yuki and its creators shall not be liable for any decisions made based on AI-generated content, any loss or damage resulting from use of the service, any inaccuracies or errors in responses, or any interruption or unavailability of the service.",
      "You agree that your use of Yuki is at your own risk.",
    ],
  },
  {
    id: "indemnity",
    title: "10. Indemnity",
    body: [
      "You agree to indemnify and hold harmless Yuki, its creators and affiliates from any claims, liabilities or damages arising from your use of the service or violation of these Terms.",
    ],
  },
  {
    id: "termination",
    title: "11. Termination",
    body: [
      "We may suspend or terminate your access to Yuki at any time if we believe you have violated these Terms or are using the service in a harmful manner. You may also stop using Yuki at any time.",
    ],
  },
  {
    id: "governing-law",
    title: "12. Governing law",
    body: [
      "These Terms are governed by the laws of India. Any disputes shall be subject to the jurisdiction of courts in India.",
    ],
  },
  {
    id: "changes",
    title: "13. Changes to these terms",
    body: [
      "We may update these Terms from time to time. Continued use of Yuki after changes are made constitutes acceptance of the updated Terms.",
    ],
  },
  {
    id: "contact",
    title: "14. Contact",
    body: [
      "For any questions regarding these Terms, contact us at hello@getyuki.app.",
    ],
  },
];

export default function TermsPage() {
  const reduce = useReducedMotion();
  return (
    <PageShell>
      <PageHeader
        eyebrow="Terms of use"
        title="The rules of the road. Short and human."
        subtitle="Effective date: May 2026. By using Yuki, you agree to the terms below. We tried hard to keep them readable."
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

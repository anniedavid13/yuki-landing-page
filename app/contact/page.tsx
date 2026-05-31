"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EnvelopeSimple, ChatCircle, ShieldCheck, InstagramLogo } from "@phosphor-icons/react";
import {
  E,
  VP,
  PageShell,
  PageHeader,
  SOCIAL_LINKS,
} from "../_components/site";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const reduce = useReducedMotion();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !message) return;
    setStatus("loading");
    setTimeout(() => setStatus("done"), 1100);
  }

  return (
    <PageShell>
      <PageHeader
        eyebrow="Say hi"
        title="We read everything"
        subtitle="Feedback, partnerships, a kind word, or a hard question. The whole team checks the inbox, and we always write back."
      />

      <section className="px-4 pb-20 lg:pb-28 bg-yk-bg">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-16 items-stretch">

          {/* Form */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VP}
            transition={{ duration: 0.6, ease: E }}
            className="bg-yk-surface rounded-2xl border border-[var(--yk-border)] p-8 lg:p-10 h-full"
          >
            {status === "done" ? (
              <div className="flex flex-col items-start gap-4 py-8">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "rgba(124,58,237,0.10)", color: "#7C3AED" }}>
                  <ShieldCheck size={22} weight="fill" />
                </div>
                <h3 className="font-display text-2xl font-bold text-yk-fg">Got it. Thank you.</h3>
                <p className="text-yk-muted text-sm leading-relaxed max-w-md">
                  Your message is in. We usually reply within two working days, sometimes sooner if the inbox is quiet.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5 h-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Your name" htmlFor="c-name">
                    <input
                      id="c-name" type="text" value={name} onChange={(e) => setName(e.target.value)}
                      placeholder="Mira K." autoComplete="name"
                      className="w-full bg-yk-surface-2 rounded-lg px-4 py-3 text-sm text-yk-fg outline-none border border-[var(--yk-border-strong)] focus:border-[#7C3AED]/60 transition-colors placeholder:text-[var(--yk-placeholder)]"
                    />
                  </Field>
                  <Field label="Email" htmlFor="c-email" required>
                    <input
                      id="c-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com" autoComplete="email" required
                      className="w-full bg-yk-surface-2 rounded-lg px-4 py-3 text-sm text-yk-fg outline-none border border-[var(--yk-border-strong)] focus:border-[#7C3AED]/60 transition-colors placeholder:text-[var(--yk-placeholder)]"
                    />
                  </Field>
                </div>
                <Field label="Message" htmlFor="c-msg" required className="flex-1 flex flex-col">
                  <textarea
                    id="c-msg" value={message} onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what's on your mind..." rows={6} required
                    className="flex-1 w-full bg-yk-surface-2 rounded-lg px-4 py-3 text-sm text-yk-fg outline-none border border-[var(--yk-border-strong)] focus:border-[#7C3AED]/60 transition-colors placeholder:text-[var(--yk-placeholder)] resize-none"
                  />
                </Field>
                <div className="flex items-center gap-3 pt-2">
                  <motion.button
                    type="submit" disabled={status === "loading"}
                    whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.12 }}
                    className="bg-[#7C3AED] hover:bg-[#6D28D9] disabled:opacity-60 text-white px-6 py-3 rounded-lg text-sm font-semibold"
                  >
                    {status === "loading" ? "Sending..." : "Send message"}
                  </motion.button>
                  <p className="text-yk-faint text-xs">We never share your email.</p>
                </div>
              </form>
            )}
          </motion.div>

          {/* Side info */}
          <div className="flex flex-col gap-4 h-full">
            <InfoCard
              icon={<EnvelopeSimple size={18} weight="light" />}
              title="Email us directly"
              body="hello@getyuki.app — for press, partnerships, or detailed feedback."
            />
            <InfoCard
              icon={<ChatCircle size={18} weight="light" />}
              title="Average reply time"
              body="Around 36 hours, sometimes sooner. Always human, never templated."
            />

            {/* Socials */}
            <div className="bg-yk-surface rounded-2xl border border-[var(--yk-border)] p-7 flex flex-col gap-4 flex-1">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(124,58,237,0.10)", color: "#7C3AED" }}>
                <InstagramLogo size={18} weight="light" />
              </div>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-[#C084FC] mb-3">find us elsewhere</p>
                <div className="flex flex-col gap-2.5">
                  {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-3 text-sm text-yk-muted hover:text-yk-fg transition-colors group"
                    >
                      <span className="w-8 h-8 rounded-lg flex items-center justify-center border border-[var(--yk-border)] bg-yk-surface-2 group-hover:text-[#7C3AED] group-hover:border-[#7C3AED]/40 transition-colors">
                        <Icon size={15} />
                      </span>
                      <span className="font-medium">{label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Field({
  label,
  htmlFor,
  required,
  className = "",
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={htmlFor} className="text-[11px] font-semibold tracking-[0.12em] uppercase text-yk-muted">
        {label}{required ? <span className="text-[#C084FC] ml-1">*</span> : null}
      </label>
      {children}
    </div>
  );
}

function InfoCard({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="bg-yk-surface rounded-2xl border border-[var(--yk-border)] p-7 flex flex-col gap-4 flex-1">
      <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(124,58,237,0.10)", color: "#7C3AED" }}>
        {icon}
      </div>
      <div>
        <h3 className="font-display text-base font-bold text-yk-fg mb-1.5">{title}</h3>
        <p className="text-yk-muted text-sm leading-relaxed">{body}</p>
      </div>
    </div>
  );
}


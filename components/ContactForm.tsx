"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import Icon, { type IconName } from "@/components/Icon";
import { SUPPORT_EMAIL } from "@/lib/site";

const TOPICS: { value: string; label: string; icon: IconName }[] = [
  { value: "Feedback", label: "Feedback", icon: "message" },
  { value: "Bug report", label: "Report a bug", icon: "bug" },
  { value: "Feature idea", label: "Feature idea", icon: "sparkles" },
  { value: "Privacy request", label: "Privacy", icon: "shield" },
];

export default function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(
    sendContact,
    null,
  );

  if (state?.ok) {
    return (
      <div className="card form-done" role="status">
        <div className="badge">
          <Icon name="check" />
        </div>
        <h3>Thanks, your message is on its way</h3>
        <p>We usually reply within a few days to the email you gave us.</p>
      </div>
    );
  }

  const err = state && !state.ok ? state : null;

  return (
    <form action={action}>
      <div className="card">
        <span className="label">What&apos;s it about?</span>
        <div className="topics" role="radiogroup" aria-label="Topic">
          {TOPICS.map((t, i) => (
            <span key={t.value}>
              <input
                type="radio"
                name="topic"
                id={`topic-${i}`}
                value={t.value}
                defaultChecked={i === 0}
              />
              <label htmlFor={`topic-${i}`}>
                <Icon name={t.icon} />
                {t.label}
              </label>
            </span>
          ))}
        </div>

        <label htmlFor="name">Your name (optional)</label>
        <input type="text" id="name" name="name" autoComplete="name" maxLength={100} placeholder="Jane" />

        <label htmlFor="email">Your email</label>
        <input
          type="email"
          id="email"
          name="email"
          autoComplete="email"
          required
          maxLength={200}
          placeholder="you@example.com"
          aria-invalid={err?.field === "email" || undefined}
        />

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          placeholder="Tell us what's on your mind"
          aria-invalid={err?.field === "message" || undefined}
        />

        {/* Spam trap, hidden from people. */}
        <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

        {err ? (
          <p className="form-error" role="alert">
            {err.error}
          </p>
        ) : (
          <p className="hint">
            We only use your email to reply. Prefer email? Write to{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
          </p>
        )}

        <button className="btn btn-primary" type="submit" disabled={pending}>
          <Icon name="send" />
          {pending ? "Sending..." : "Send message"}
        </button>
      </div>
    </form>
  );
}

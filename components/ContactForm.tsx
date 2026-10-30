"use client";

import { useState } from "react";
import Icon, { type IconName } from "@/components/Icon";
import { APP_NAME, SUPPORT_EMAIL } from "@/lib/site";

const TOPICS: { value: string; label: string; icon: IconName }[] = [
  { value: "Feedback", label: "Feedback", icon: "message" },
  { value: "Bug report", label: "Report a bug", icon: "bug" },
  { value: "Feature idea", label: "Feature idea", icon: "sparkles" },
];

/** There is no server, so sending opens the visitor's email app. */
export default function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0].value);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const ready = message.trim().length >= 10;

  function send(e: React.FormEvent) {
    e.preventDefault();
    if (!ready) return;
    const body = (name.trim() ? `From: ${name.trim()}\n\n` : "") + message.trim();
    window.location.href =
      `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`${APP_NAME}: ${topic}`)}` +
      `&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={send} noValidate>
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
                checked={topic === t.value}
                onChange={() => setTopic(t.value)}
              />
              <label htmlFor={`topic-${i}`}>
                <Icon name={t.icon} />
                {t.label}
              </label>
            </span>
          ))}
        </div>

        <label htmlFor="name">Your name (optional)</label>
        <input
          type="text"
          id="name"
          autoComplete="name"
          placeholder="Jane"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          placeholder="Tell us what's on your mind"
          value={message}
          onChange={e => setMessage(e.target.value)}
        />
        <p className="hint">
          {ready
            ? "Opens your email app with this message ready to send."
            : "At least 10 characters."}
        </p>

        <button className="btn btn-primary" type="submit" disabled={!ready}>
          <Icon name="send" />
          Send message
        </button>
      </div>
    </form>
  );
}

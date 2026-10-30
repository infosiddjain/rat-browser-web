import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import {
  APP_NAME,
  PRIVACY_EFFECTIVE_DATE,
  PRIVACY_SECTIONS,
  PRIVACY_TOC,
  SUPPORT_EMAIL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `${APP_NAME} does not collect, sell or share your personal information. Read the full privacy policy.`,
};

export default function PrivacyPage() {
  return (
    <div className="wrap">
      <div className="page-hero">
        <div className="badge">
          <Icon name="shield" />
        </div>
        <h1>Your privacy matters</h1>
        <p>Effective {PRIVACY_EFFECTIVE_DATE}</p>
        <ul className="toc">
          {PRIVACY_TOC.map(t => (
            <li key={t.id}>
              <a href={`#${t.id}`}>{t.label}</a>
            </li>
          ))}
        </ul>
      </div>

      <article className="doc">
        <div className="card">
          <div className="summary">
            <Icon name="shield-check" />
            <p>
              The short version: {APP_NAME} does not collect, sell or share your
              personal information. We don&apos;t have accounts, and we don&apos;t
              track what you browse.
            </p>
          </div>

          {PRIVACY_SECTIONS.map(s => (
            <div key={s.id} className="doc-section">
              <h2 id={s.id}>{s.title}</h2>
              {s.body.map(p => (
                <p key={p}>{p}</p>
              ))}
            </div>
          ))}

          <div className="doc-section">
            <h2 id="contact">Contact</h2>
            <p>
              Questions about this policy? Email{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> or use our{" "}
              <Link href="/contact">contact page</Link>.
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}

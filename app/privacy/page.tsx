import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import {
  APP_NAME,
  DEVELOPER_NAME,
  PRIVACY_EFFECTIVE_DATE,
  PRIVACY_SECTIONS,
  PRIVACY_TOC,
  SUPPORT_EMAIL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How the ${APP_NAME} app and website handle your information. The app collects no personal data.`,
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
              The short version: the {APP_NAME} app does not collect, sell or
              share your personal information. There are no accounts, no
              analytics and no ads SDKs, and everything you do in the browser
              stays on your phone.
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
              Questions or requests about this policy? Email{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> or use our{" "}
              <Link href="/contact">contact page</Link>.
            </p>
            <p>
              {DEVELOPER_NAME}, developer of {APP_NAME}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}

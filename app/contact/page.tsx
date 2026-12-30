import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import { APP_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Send feedback, report a bug or suggest a feature for ${APP_NAME}.`,
};

const FAQ = [
  {
    q: "A site doesn't work properly",
    a: "Try reloading the page, or open the menu and tap Desktop to switch desktop mode on or off. If it still breaks, report it here with the site address.",
  },
  {
    q: "How do I clear my history?",
    a: "Open the menu, then History. You can delete single pages or clear everything. Settings > Clear browsing data also removes cookies and cache.",
  },
];

export default function ContactPage() {
  return (
    <div className="wrap">
      <div className="page-hero">
        <div className="badge">
          <Icon name="message" />
        </div>
        <h1>We&apos;d love to hear from you</h1>
        <p>
          Found a bug, have an idea, or just want to say hi? Send us a message.
          We read every one.
        </p>
      </div>

      <div className="contact-grid">
        <ContactForm />

        <aside className="side">
          <div className="card">
            <div className="badge">
              <Icon name="mail" />
            </div>
            <h3>Email us</h3>
            <p>
              Prefer your own email app? Write to{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
            </p>
          </div>
          <div className="card">
            <div className="badge">
              <Icon name="phone" />
            </div>
            <h3>From the app</h3>
            <p>In {APP_NAME}, open the menu, then About &amp; support, and tap
              Contact us.</p>
          </div>
          <div className="card faq">
            <h3 className="faq-title">Quick answers</h3>
            {FAQ.map(item => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
            <details>
              <summary>Does {APP_NAME} track me?</summary>
              <p>
                No. The app has no accounts, analytics or ad SDKs. See the{" "}
                <Link href="/privacy">privacy policy</Link>.
              </p>
            </details>
          </div>
        </aside>
      </div>
    </div>
  );
}

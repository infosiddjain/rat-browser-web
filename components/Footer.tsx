import Link from "next/link";
import {
  APP_NAME,
  COPYRIGHT_YEAR,
  DEVELOPER_NAME,
  MORE_APPS_URL,
  SOCIAL_LINKS,
  SUPPORT_EMAIL,
} from "@/lib/site";

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <span>
          &copy; {COPYRIGHT_YEAR} {APP_NAME}. Developed by {DEVELOPER_NAME}
        </span>
        <nav aria-label="Footer">
          <Link href="/">Home</Link>
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/contact">Contact</Link>
          <a href={`mailto:${SUPPORT_EMAIL}`}>Email</a>
          <a href={MORE_APPS_URL}>More apps</a>
        </nav>
        <nav aria-label="Developer">
          {SOCIAL_LINKS.map(l => (
            <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer">
              {l.name}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

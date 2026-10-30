import Link from "next/link";
import { APP_NAME, COPYRIGHT_YEAR, SUPPORT_EMAIL } from "@/lib/site";

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <span>
          &copy; {COPYRIGHT_YEAR} {APP_NAME}
        </span>
        <nav aria-label="Footer">
          <Link href="/">Home</Link>
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/contact">Contact</Link>
          <a href={`mailto:${SUPPORT_EMAIL}`}>Email</a>
        </nav>
      </div>
    </footer>
  );
}

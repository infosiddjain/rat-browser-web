import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import StoreButton from "@/components/StoreButton";
import { FEATURES, SCREENSHOTS } from "@/lib/site";

// Raw app screenshots are 1080x2400; these are 540px-wide copies.
const SHOT = { width: 540, height: 1200 };

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">
              <Icon name="shield-check" />
              Private by design
            </span>
            <h1>
              Browse <em>faster.</em>
              <br />
              Leave no trail.
            </h1>
            <p className="lead">
              Rat Browser is a small, quick web browser that gets you where you
              want to go, without the clutter. Private tabs ready, no account
              needed, and nothing about you sent anywhere.
            </p>
            <div className="hero-actions">
              <StoreButton />
              <Link className="btn btn-secondary" href="/#features">
                See features
                <Icon name="arrow-right" />
              </Link>
            </div>
            <div className="hero-notes">
              {["Free", "No account", "No tracking"].map(note => (
                <span key={note}>
                  <Icon name="check" />
                  {note}
                </span>
              ))}
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="phone a">
              <Image src="/screens/1-start.jpg" alt="" {...SHOT} priority />
            </div>
            <div className="phone b">
              <Image src="/screens/6-private.jpg" alt="" {...SHOT} priority />
            </div>
          </div>
        </div>
      </section>

      <section id="features">
        <div className="wrap">
          <Reveal className="section-head">
            <h2>Everything you need. Nothing you don&apos;t.</h2>
            <p>
              A clean browser with the features people actually use, made quick
              and simple.
            </p>
          </Reveal>
          <div className="features">
            {FEATURES.map(f => (
              <Reveal as="article" className="card feature" key={f.title}>
                <div className="badge">
                  <Icon name={f.icon} />
                </div>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="gallery">
        <div className="wrap">
          <Reveal className="section-head">
            <h2>Looks good in every color</h2>
            <p>
              Pick a theme and a wallpaper. The whole app, splash screen
              included, follows along.
            </p>
          </Reveal>
          <div className="shots">
            {SCREENSHOTS.map(s => (
              <Reveal as="figure" className="shot" key={s.src}>
                <div className="phone">
                  <Image src={s.src} alt={s.alt} {...SHOT} />
                </div>
                <p>{s.caption}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Reveal className="privacy-band">
            <div>
              <h2>Private by design</h2>
              <p>
                We don&apos;t have accounts and we don&apos;t track what you
                browse. Your settings, history and downloads stay on your phone.
              </p>
              <Link className="btn btn-secondary" href="/privacy">
                Read the privacy policy
                <Icon name="arrow-right" />
              </Link>
            </div>
            <ul>
              {[
                "No data collected, sold or shared",
                "History you can turn off or clear any time",
                "Downloads saved straight to your phone",
                "No analytics or ad SDKs inside the app",
              ].map(item => (
                <li key={item}>
                  <Icon name="check" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="cta">
        <Reveal className="wrap">
          <Image src="/logo.svg" alt="Rat Browser icon" width={88} height={88} />
          <h2>Give Rat Browser a try</h2>
          <p className="lead cta-lead">
            Light on memory, quick to open, and made to be simple.
          </p>
          <div className="hero-actions">
            <StoreButton />
            <Link className="btn btn-secondary" href="/contact">
              Contact us
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}

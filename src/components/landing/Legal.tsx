import Link from "next/link";
import "./landing.css";
import { Header } from "./LandingClient";
import { LandingFooter } from "./Landing";
import { landing } from "@/lib/landing";
import { copy } from "@/lib/i18n";
import { PRIVACY, TERMS } from "@/lib/legal";
import { localize, type LangCode } from "@/lib/site";

/* Privacy and terms, in the same white look as the landing page. */
export default function Legal({ kind, lang }: { kind: "privacy" | "terms"; lang: LangCode }) {
  const c = landing[lang];
  const t = copy[lang].legal;
  const sections = (kind === "privacy" ? PRIVACY : TERMS)[lang];
  return (
    <div className="lp">
      <a className="lp-skip" href="#main">
        {c.skip}
      </a>
      <Header c={c} hasForm={false} />
      <main id="main" className="lp-legal">
        <div className="lp-wrap">
          <h1 className="lp-h2">{kind === "privacy" ? t.privacyTitle : t.termsTitle}</h1>
          <p className="lp-micro">{kind === "privacy" ? t.privacyUpdated : t.updated}</p>
          {sections.map((s) => (
            <section key={s.h2}>
              <h2>{s.h2}</h2>
              <p>{s.body}</p>
            </section>
          ))}
          <Link className="lp-link" href={localize(lang, "/")}>
            {lang === "en" ? "Back to the home page" : "Volver al inicio"}
          </Link>
        </div>
      </main>
      <LandingFooter lang={lang} />
    </div>
  );
}

import Link from "next/link";
import Image from "next/image";
import "./landing.css";
import JsonLd from "../JsonLd";
import SiteLd from "../SiteLd";
import { Header, HeroFilm, Reveals, StickyCta, BookForm } from "./LandingClient";
import { landing, parts } from "@/lib/landing";
import { pages } from "@/lib/pages";
import { SHOTS, shotAlt } from "@/lib/shots";
import type { ShotKey } from "@/lib/shots";

const HOME_WORK: ShotKey[] = ["agave", "xstatic", "dental", "rosario"];
import { faqLd } from "@/lib/seo";
import { SITE, localize, type LangCode } from "@/lib/site";

export const bookHref = SITE.booking || "#agendar";
export const bookProps = SITE.booking ? ({ target: "_blank", rel: "noopener noreferrer" } as const) : {};

/* Headline words, each inside its own mask so they can rise into place (CSS only; see .lp-w in landing.css).
   Pieces that touch with no space between them, like an italic word and its full stop, share one mask so the
   line can never break between them. `*word*` stays the italic navy word. */
export function Words({ text, plain = false }: { text: string; plain?: boolean }) {
  if (plain) return <>{parts(text).map((p, i) => (p.em ? <em key={i}>{p.t}</em> : <span key={i}>{p.t}</span>))}</>;
  const groups: { t: string; em: boolean }[][] = [];
  let open = false;
  for (const p of parts(text)) {
    for (const tok of p.t.split(/(\s+)/)) {
      if (!tok) continue;
      if (/^\s+$/.test(tok)) {
        open = false;
        continue;
      }
      if (open) groups[groups.length - 1].push({ t: tok, em: p.em });
      else groups.push([{ t: tok, em: p.em }]);
      open = true;
    }
  }
  return (
    <>
      {groups.map((g, i) => (
        <span key={i}>
          {i > 0 ? " " : null}
          <span className="lp-w">
            <span style={{ ["--i" as string]: i }}>{g.map((p, j) => (p.em ? <em key={j}>{p.t}</em> : <span key={j}>{p.t}</span>))}</span>
          </span>
        </span>
      ))}
    </>
  );
}

export const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export function LandingFooter({ lang, transcript = false }: { lang: LangCode; transcript?: boolean }) {
  const c = landing[lang];
  const h = (p: string) => localize(lang, p);
  return (
    <footer className="lp-footer">
      <div className="lp-wrap lp-foot-grid">
        <div>
          <p className="lp-foot-brand">Littleman Labs</p>
          <p className="lp-foot-tag">{c.footer.tag}</p>
        </div>
        <div>
          <p className="lp-foot-h">{pages[lang].footer.pages}</p>
          <Link href={h("/services")}>{pages[lang].nav.services}</Link>
          <Link href={h("/work")}>{pages[lang].nav.work}</Link>
          <Link href={h("/about")}>{pages[lang].nav.about}</Link>
          <Link href={h("/contact")}>{pages[lang].nav.contact}</Link>
        </div>
        <div>
          <p className="lp-foot-h">{c.footer.connect}</p>
          <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneLabel}</a>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
        <div>
          <p className="lp-foot-h">{c.footer.legal}</p>
          <Link href={h("/privacy")}>{c.footer.privacy}</Link>
          <Link href={h("/terms")}>{c.footer.terms}</Link>
          <span className="lp-social">
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer">
              TikTok
            </a>
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
          </span>
        </div>
      </div>
      <div className="lp-wrap lp-foot-row">
        <span>
          © {new Date().getFullYear()} Littleman Labs. {c.footer.rights}
        </span>
      </div>
      {transcript ? (
        <div className="lp-wrap lp-transcript">
          <details>
            <summary>{c.transcript.title}</summary>
            <p>{c.transcript.lines}</p>
            {c.transcript.note ? <p className="lp-transcript-note">{c.transcript.note}</p> : null}
          </details>
        </div>
      ) : null}
    </footer>
  );
}

/* ---------- booking band: used at the foot of every page that has the form ---------- */
export function BookBand({ lang, title, body }: { lang: LangCode; title?: string; body?: string }) {
  const c = landing[lang];
  return (
    <section id="agendar" className="lp-book" aria-labelledby="book-title">
      <div className="lp-wrap lp-book-grid">
        <div data-r>
          <p className="lp-label lp-label-light">{c.book.label}</p>
          <h2 id="book-title" className="lp-h2 lp-h2-light">
            <Words text={title ?? c.book.title} />
          </h2>
          <p className="lp-body lp-body-light">{body ?? c.book.body}</p>
        </div>
        <div className="lp-form-card" data-r style={{ ["--d" as string]: "90ms" }}>
          <BookForm c={c.book.form} lang={lang} />
        </div>
      </div>
    </section>
  );
}

export default function Landing({ lang }: { lang: LangCode }) {
  const c = landing[lang];
  const h = (p: string) => localize(lang, p);

  const video = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: c.video.name,
    description: c.video.description,
    thumbnailUrl: `${SITE.url}/video/landing-reel-poster.webp`,
    contentUrl: `${SITE.url}/video/landing-reel.mp4`,
    uploadDate: "2026-11-28",
    duration: "PT23S",
    inLanguage: "es",
    transcript: landing.es.transcript.lines,
    publisher: { "@id": `${SITE.url}/#organization` },
  };

  return (
    <div className="lp">
      <SiteLd lang={lang} />
      <JsonLd data={[faqLd(c.faq.items.map((f) => ({ q: f.q, a: f.a }))), video]} />
      <a className="lp-skip" href="#main">
        {c.skip}
      </a>
      <Header c={c} />

      <main id="main">
        {/* ---------- hero: the whole reel on the right, the headline and the call button on the left ---------- */}
        <section className="lp-hero3" aria-labelledby="hero-title">
          <div className="lp-hero3-copy">
            <p className="lp-eyebrow lp-in" style={{ ["--d" as string]: "60ms" }}>
              {c.hero.eyebrow}
            </p>
            <h1 id="hero-title" className="lp-hero3-h1 lp-in" style={{ ["--d" as string]: "120ms" }}>
              <span>{c.hero.l1}</span> <span>
                <Words text={c.hero.l2} plain />
              </span>
            </h1>
            <p className="lp-lead lp-in" style={{ ["--d" as string]: "260ms" }}>
              {c.hero.body}
            </p>
            <div className="lp-cta lp-in" style={{ ["--d" as string]: "340ms" }}>
              <a className="lp-btn lp-btn-call lp-btn-lg" href={bookHref} {...bookProps}>
                {c.hero.cta}
                <Arrow />
              </a>
              <a className="lp-link" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                {c.hero.wa}
              </a>
            </div>
            <p className="lp-micro lp-in" style={{ ["--d" as string]: "420ms" }}>
              {c.hero.note}
            </p>
          </div>
          <div className="lp-hero3-film lp-in" style={{ ["--d" as string]: "150ms" }}>
            <HeroFilm c={c} />
          </div>
        </section>

        {/* ---------- real work ---------- */}
        <section className="lp-sec lp-sec-tight" aria-labelledby="work-title">
          <div className="lp-wrap">
            <p className="lp-label" data-r>
              {c.work.label}
            </p>
            <h2 id="work-title" className="lp-h2" data-r>
              <Words text={c.work.title} />
            </h2>
            <div className="lp-work">
              {c.work.items.map((w, i) => (
                <article key={w.n} className="lp-case" data-r style={{ ["--d" as string]: `${i * 90}ms` }}>
                  <a className="lp-browser lp-frame" href={`https://${SHOTS[HOME_WORK[i]].host}`} target="_blank" rel="noopener noreferrer" aria-label={`${w.n}: ${SHOTS[HOME_WORK[i]].host}`}>
                    <Image src={SHOTS[HOME_WORK[i]].hero} alt={shotAlt(lang, HOME_WORK[i], "hero")} width={2400} height={1500} sizes="(min-width: 900px) 46vw, 92vw" />
                  </a>
                  <h3>{w.n}</h3>
                  <p className="lp-case-k">{w.k}</p>
                  <p>{w.d}</p>
                </article>
              ))}
            </div>
            <p className="lp-more-row" data-r>
              <Link className="lp-link" href={h("/work")}>
                {c.work.all} <Arrow />
              </Link>
            </p>
          </div>
        </section>

        {/* ---------- the problem: one statement, three plain rows ---------- */}
        <section className="lp-sec" aria-labelledby="problem-title">
          <div className="lp-wrap">
            <p className="lp-label" data-r>
              {c.problem.label}
            </p>
            <h2 id="problem-title" className="lp-h2 lp-wide" data-r>
              <Words text={c.problem.title} />
            </h2>
            <p className="lp-body" data-r>
              {c.problem.body}
            </p>
            <ol className="lp-rows">
              {c.problem.items.map((it) => (
                <li key={it.t} data-r>
                  <h3>{it.t}</h3>
                  <p>{it.d}</p>
                </li>
              ))}
            </ol>
            <p className="lp-close" data-r>
              {c.problem.close}
            </p>
          </div>
        </section>

        {/* ---------- the system: two plain rows, no cards ---------- */}
        <section className="lp-sec lp-sec-tight" aria-labelledby="system-title">
          <div className="lp-wrap">
            <p className="lp-label" data-r>
              {c.system.label}
            </p>
            <h2 id="system-title" className="lp-h2" data-r>
              <Words text={c.system.title} />
            </h2>
            <p className="lp-body" data-r>
              {c.system.body}
            </p>
            <div className="lp-rows">
              {[c.system.web, c.system.growth].map((s) => (
                <article key={s.k} className="lp-row-big" data-r>
                  <div>
                    <p className="lp-label">{s.k}</p>
                    <h3>{s.title}</h3>
                  </div>
                  <div>
                    <p>{s.body}</p>
                    <ul className="lp-points">
                      {s.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                    <Link className="lp-link lp-more" href={h(s === c.system.web ? "/services/websites" : "/services/ads")}>
                      {pages[lang].services.more} <Arrow />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- process ---------- */}
        <section className="lp-sec lp-sec-tight" aria-labelledby="process-title">
          <div className="lp-wrap">
            <p className="lp-label" data-r>
              {c.process.label}
            </p>
            <h2 id="process-title" className="lp-h2" data-r>
              <Words text={c.process.title} />
            </h2>
            <ol className="lp-rows">
              {c.process.steps.map((s) => (
                <li key={s.t} data-r>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- founder ---------- */}
        <section className="lp-sec" aria-labelledby="about-title">
          <div className="lp-wrap lp-about">
            <div className="lp-portrait lp-frame" data-r>
              <Image src="/brand/allan-2.jpg" alt={c.about.alt} width={1080} height={1350} sizes="(min-width: 900px) 40vw, 90vw" />
            </div>
            <div data-r style={{ ["--d" as string]: "90ms" }}>
              <p className="lp-label">{c.about.label}</p>
              <h2 id="about-title" className="lp-h2">
                <Words text={c.about.title} />
              </h2>
              <p className="lp-role">{c.about.role}</p>
              <p className="lp-body">{c.about.body}</p>
              <p className="lp-body">{c.about.body2}</p>
              <p className="lp-more-row">
                <Link className="lp-link" href={h("/about")}>
                  {pages[lang].nav.about} <Arrow />
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* ---------- FAQ (answers also feed search and AI engines) ---------- */}
        <section className="lp-sec lp-sec-tight" aria-labelledby="faq-title">
          <div className="lp-wrap lp-faq-grid">
            <div>
              <p className="lp-label" data-r>
                {c.faq.label}
              </p>
              <h2 id="faq-title" className="lp-h2" data-r>
                <Words text={c.faq.title} />
              </h2>
            </div>
            <div className="lp-faq">
              {c.faq.items.map((f, i) => (
                <details key={f.q} data-r style={{ ["--d" as string]: `${i * 40}ms` }}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <BookBand lang={lang} />
      </main>

      <LandingFooter lang={lang} transcript />

      <StickyCta label={c.sticky} />
      <Reveals />
    </div>
  );
}

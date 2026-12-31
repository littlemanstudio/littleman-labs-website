import { PauseStrip } from "./PauseStrip";
import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import "./landing.css";
import "./gallery.css";
import { GalleryReveals, Loader, Passage, Reel } from "./GalleryClient";
import { gallery, PROJECTS, REEL, FLOAT_A, FLOAT_B } from "@/lib/gallery";
import JsonLd from "../JsonLd";
import SiteLd from "../SiteLd";
import { Header, HeroFilm, Reveals, StickyCta, BookForm } from "./LandingClient";
import { landing, parts } from "@/lib/landing";
import { pages } from "@/lib/pages";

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
        <span>
          {lang === "en"
            ? "If any part of this site does not work with your screen reader, keyboard or larger text, write to "
            : "Si algo de este sitio no te funciona con lector de pantalla, teclado o letra grande, escribe a "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          {lang === "en" ? " and we will fix it." : " y lo corregimos."}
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

  const g = gallery[lang];
  const words = (text: string) =>
    text.replace(/\*/g, "").split(" ").map((w, i) => (
      <Fragment key={i}>
        {i > 0 ? " " : null}
        <span className="lg-w" style={{ ["--i" as string]: i }}>
          {w}
        </span>
      </Fragment>
    ));

  return (
    <div className="lp lg">
      <SiteLd lang={lang} />
      <JsonLd data={[faqLd(c.faq.items.map((f) => ({ q: f.q, a: f.a }))), video]} />
      <Loader cmd={g.loaderCmd} line={g.loaderLine} />
      <noscript>
        <style>{".lg-loader{display:none}.lg-w,.lg [data-g]{opacity:1!important;filter:none!important;transform:none!important}"}</style>
      </noscript>
      <a className="lp-skip" href="#main">
        {c.skip}
      </a>
      <Header c={c} />

      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <clipPath id="lg-folder" clipPathUnits="objectBoundingBox">
          <path d="M0 .07Q0 0 .06 0H.38C.46 0 .47 .11 .55 .11H.94Q1 .11 1 .18V.93Q1 1 .94 1H.06Q0 1 0 .93Z" />
        </clipPath>
      </svg>

      <main id="main">
        <section className="lg-hero" aria-labelledby="hero-title">
          <h1 id="hero-title">{words(c.hero.title)}</h1>
          <p className="lg-sub">{g.heroSub}</p>
          <div className="lg-actions">
            <a className="lg-pill lg-pill-ink" href="#trabajo">
              {g.explore}
            </a>
            <a className="lg-pill" href={bookHref} {...bookProps}>
              {c.hero.cta}
            </a>
          </div>
        </section>

        <div className="lg-moving">
          <Reel images={REEL} label={g.reelLabel} />
          <div className="lg-marquee lg-mono" aria-hidden="true">
            <div>
              {[...g.marquee, ...g.marquee, ...g.marquee, ...g.marquee].map((m, i) => (
                <span key={i}>{m}</span>
              ))}
            </div>
          </div>
          <PauseStrip className="lg-hold" pause={lang === "en" ? "Pause motion" : "Pausar movimiento"} play={lang === "en" ? "Resume motion" : "Reanudar movimiento"} />
        </div>

        <section className="lg-sec lg-wrap lg-about" aria-labelledby="about-title">
          <div className="lg-film">
            <HeroFilm c={c} />
          </div>
          <div>
            <p className="lg-mono" data-g>
              {c.about.label}
            </p>
            <h2 id="about-title" data-g>
              {g.aboutHead}
            </h2>
            <p data-g>{c.about.body}</p>
            <p data-g>{c.about.body2}</p>
            <ul className="lg-rows">
              {[
                { s: c.system.web, to: "/services/websites" },
                { s: c.system.growth, to: "/services/ads" },
              ].map(({ s, to }) => (
                <li key={s.k} data-g>
                  <Link href={h(to)}>
                    <h3>{s.k}</h3>
                    <p>{s.body}</p>
                  </Link>
                </li>
              ))}
              {c.process.steps.map((s) => (
                <li key={s.t} data-g>
                  <a>
                    <h3>{s.t}</h3>
                    <p>{s.d}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="trabajo" className="lg-sec lg-wrap" aria-labelledby="work-title">
          <p className="lg-mono" data-g>
            {g.foldersEyebrow}
          </p>
          <div className="lg-head" data-g>
            <h2 id="work-title">{g.foldersHead}</h2>
            <p>{g.foldersHint}</p>
          </div>
          <ul className="lg-grid">
            {PROJECTS.map((p) => (
              <li key={p.key} className="lg-piece" data-g>
                <a href={`https://${p.host}`} target="_blank" rel="noopener noreferrer">
                  <div className="lg-folder">
                    <i className="lg-folder-shadow" />
                    <div className="lg-back" style={{ backgroundImage: `url(${p.shots[0]})` }} />
                    <i className="lg-peek" style={{ backgroundImage: `url(${p.shots[1]})` }} />
                    <i className="lg-peek" style={{ backgroundImage: `url(${p.shots[2]})` }} />
                    <div className="lg-front" />
                    <div className="lg-info">
                      <strong>{p.name}</strong>
                      <span>{p[lang]}</span>
                    </div>
                    <span className="lg-go-btn" aria-hidden="true">
                      <Arrow />
                    </span>
                  </div>
                  <p className="lg-under lg-mono">
                    <span>{p.host.replace("-preview.vercel.app", "")}</span>
                    <span>{p.preview ? g.preview : g.live}</span>
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <Passage lines={g.passage} a={FLOAT_A} b={FLOAT_B} />
      </main>

      <div className="lg-night">
        <section className="lg-wrap lg-contact">
          <p className="lg-mono" data-g>
            {g.contactEyebrow}
          </p>
          <h2 data-g>{g.contactHead}</h2>
          <div className="lg-actions" data-g>
            <a className="lg-pill lg-pill-ink" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a className="lg-pill" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            <a className="lg-pill" href={SITE.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </div>
        </section>
        <BookBand lang={lang} />
        <section className="lg-wrap lg-faq" aria-labelledby="faq-title">
          <h2 id="faq-title" className="lg-mono">
            {c.faq.label}
          </h2>
          {c.faq.items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>
        <LandingFooter lang={lang} transcript />
      </div>

      <StickyCta label={c.sticky} />
      <Reveals />
      <GalleryReveals />
    </div>
  );
}

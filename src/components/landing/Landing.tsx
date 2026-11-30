import Link from "next/link";
import Image from "next/image";
import "./landing.css";
import JsonLd from "../JsonLd";
import SiteLd from "../SiteLd";
import { Header, HeroFilm, Reveals, StickyCta, BookForm } from "./LandingClient";
import { landing, parts } from "@/lib/landing";
import { faqLd } from "@/lib/seo";
import { SITE, localize, type LangCode } from "@/lib/site";

const bookHref = SITE.booking || "#agendar";
const bookProps = SITE.booking ? ({ target: "_blank", rel: "noopener noreferrer" } as const) : {};

function Em({ text }: { text: string }) {
  return (
    <>
      {parts(text).map((p, i) => (p.em ? <em key={i}>{p.t}</em> : <span key={i}>{p.t}</span>))}
    </>
  );
}

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const Check = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12.5 4.2 4.2L19 7" />
  </svg>
);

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
        {/* ---------- hero: what we do, one action ---------- */}
        <section className="lp-hero" aria-labelledby="hero-title">
          <div className="lp-wrap lp-hero-grid">
            <div className="lp-hero-copy">
              <p className="lp-eyebrow lp-in" style={{ ["--d" as string]: "0ms" }}>
                {c.hero.eyebrow}
              </p>
              <h1 id="hero-title" className="lp-h1 lp-in" style={{ ["--d" as string]: "80ms" }}>
                <Em text={c.hero.title} />
              </h1>
              <p className="lp-lead lp-in" style={{ ["--d" as string]: "180ms" }}>
                {c.hero.body}
              </p>
              <div className="lp-cta lp-in" style={{ ["--d" as string]: "280ms" }}>
                <a className="lp-btn lp-btn-navy lp-btn-lg" href={bookHref} {...bookProps}>
                  {c.hero.cta}
                  <Arrow />
                </a>
                <a className="lp-btn lp-btn-ghost lp-btn-lg" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                  {c.hero.wa}
                </a>
              </div>
              <p className="lp-micro lp-in" style={{ ["--d" as string]: "340ms" }}>
                {c.hero.note}
              </p>
            </div>
            <div className="lp-hero-film lp-in" style={{ ["--d" as string]: "200ms" }}>
              <HeroFilm c={c} />
            </div>
          </div>
          <div className="lp-wrap">
            <ul className="lp-facts" data-r>
              {c.facts.map((f) => (
                <li key={f.n}>
                  <strong>{f.n}</strong>
                  <span>{f.l}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- the problem: why requests do not become customers ---------- */}
        <section className="lp-sec lp-alt-bg" aria-labelledby="problem-title">
          <div className="lp-wrap lp-narrow">
            <p className="lp-label" data-r>
              {c.problem.label}
            </p>
            <h2 id="problem-title" className="lp-h2" data-r>
              <Em text={c.problem.title} />
            </h2>
            <p className="lp-body" data-r>
              {c.problem.body}
            </p>
          </div>
          <div className="lp-wrap">
            <ol className="lp-problems">
              {c.problem.items.map((it, i) => (
                <li key={it.t} data-r style={{ ["--d" as string]: `${i * 90}ms` }}>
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

        {/* ---------- the system ---------- */}
        <section className="lp-sec" aria-labelledby="system-title">
          <div className="lp-wrap">
            <div className="lp-head">
              <p className="lp-label" data-r>
                {c.system.label}
              </p>
              <h2 id="system-title" className="lp-h2" data-r>
                <Em text={c.system.title} />
              </h2>
              <p className="lp-body" data-r>
                {c.system.body}
              </p>
            </div>
            <div className="lp-bento">
              <article className="lp-card" data-r>
                <p className="lp-card-k">{c.system.web.k}</p>
                <h3>{c.system.web.title}</h3>
                <p>{c.system.web.body}</p>
                <ul className="lp-points">
                  {c.system.web.points.map((p) => (
                    <li key={p}>
                      <Check />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link className="lp-link" href={h(c.system.web.to)}>
                  {c.system.web.more}
                  <Arrow />
                </Link>
              </article>
              <article className="lp-card lp-card-navy" data-r style={{ ["--d" as string]: "90ms" }}>
                <p className="lp-card-k">{c.system.growth.k}</p>
                <h3>{c.system.growth.title}</h3>
                <p>{c.system.growth.body}</p>
                <ul className="lp-points">
                  {c.system.growth.points.map((p) => (
                    <li key={p}>
                      <Check />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link className="lp-link" href={h(c.system.growth.to)}>
                  {c.system.growth.more}
                  <Arrow />
                </Link>
              </article>
              <aside className="lp-report" data-r aria-label={c.system.report.title}>
                <div className="lp-report-top">
                  <strong>{c.system.report.title}</strong>
                  <span>{c.system.report.sample}</span>
                </div>
                <div className="lp-report-grid">
                  {c.system.report.metrics.map((m) => (
                    <div key={m} className="lp-metric">
                      <span>{m}</span>
                      <i aria-hidden="true" />
                    </div>
                  ))}
                </div>
                <svg className="lp-spark" viewBox="0 0 400 70" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 58 C40 54 60 40 100 44 S170 20 210 26 S290 10 330 14 S380 6 400 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </aside>
            </div>
          </div>
        </section>

        {/* ---------- process ---------- */}
        <section className="lp-sec lp-alt-bg" aria-labelledby="process-title">
          <div className="lp-wrap">
            <div className="lp-head">
              <p className="lp-label" data-r>
                {c.process.label}
              </p>
              <h2 id="process-title" className="lp-h2" data-r>
                <Em text={c.process.title} />
              </h2>
            </div>
            <ol className="lp-steps">
              {c.process.steps.map((s, i) => (
                <li key={s.t} data-r style={{ ["--d" as string]: `${i * 80}ms` }}>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- real work ---------- */}
        <section className="lp-sec" aria-labelledby="work-title">
          <div className="lp-wrap">
            <div className="lp-head lp-head-row">
              <div>
                <p className="lp-label" data-r>
                  {c.work.label}
                </p>
                <h2 id="work-title" className="lp-h2" data-r>
                  <Em text={c.work.title} />
                </h2>
              </div>
              <Link className="lp-link" href={h(c.work.to)} data-r>
                {c.work.all}
                <Arrow />
              </Link>
            </div>
            <div className="lp-work">
              {c.work.items.map((w, i) => (
                <article key={w.n} className="lp-case" data-r style={{ ["--d" as string]: `${i * 90}ms` }}>
                  <div className="lp-browser">
                    <div className="lp-browser-bar" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </div>
                    <Image src={w.img} alt={w.alt} width={1800} height={1025} sizes="(min-width: 900px) 46vw, 92vw" />
                  </div>
                  <h3>{w.n}</h3>
                  <p className="lp-case-k">{w.k}</p>
                  <p>{w.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- founder ---------- */}
        <section className="lp-sec lp-alt-bg" aria-labelledby="about-title">
          <div className="lp-wrap lp-about">
            <div className="lp-portrait" data-r>
              <Image src="/brand/allan.jpg" alt={c.about.alt} width={720} height={900} sizes="(min-width: 900px) 40vw, 90vw" />
            </div>
            <div data-r style={{ ["--d" as string]: "90ms" }}>
              <p className="lp-label">{c.about.label}</p>
              <h2 id="about-title" className="lp-h2">
                <Em text={c.about.title} />
              </h2>
              <p className="lp-role">{c.about.role}</p>
              <p className="lp-body">{c.about.body}</p>
              <p className="lp-body">{c.about.body2}</p>
              <Link className="lp-link" href={h(c.about.to)}>
                {c.about.more}
                <Arrow />
              </Link>
            </div>
          </div>
        </section>

        {/* ---------- FAQ (answers also feed search and AI engines) ---------- */}
        <section className="lp-sec" aria-labelledby="faq-title">
          <div className="lp-wrap lp-faq-grid">
            <div>
              <p className="lp-label" data-r>
                {c.faq.label}
              </p>
              <h2 id="faq-title" className="lp-h2" data-r>
                {c.faq.title}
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

        {/* ---------- booking ---------- */}
        <section id="agendar" className="lp-book" aria-labelledby="book-title">
          <div className="lp-wrap lp-book-grid">
            <div data-r>
              <p className="lp-label lp-label-light">{c.book.label}</p>
              <h2 id="book-title" className="lp-h2 lp-h2-light">
                <Em text={c.book.title} />
              </h2>
              <p className="lp-body lp-body-light">{c.book.body}</p>
              <ol className="lp-next">
                {c.book.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>
            <div className="lp-form-card" data-r style={{ ["--d" as string]: "90ms" }}>
              <BookForm c={c.book.form} lang={lang} />
            </div>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-wrap lp-foot-grid">
          <div>
            <p className="lp-foot-brand">Littleman Labs</p>
            <p className="lp-foot-tag">{c.footer.tag}</p>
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
            <p className="lp-foot-h">{c.footer.site}</p>
            <Link href={h("/services/websites")}>{c.footer.services[0]}</Link>
            <Link href={h("/services/ads")}>{c.footer.services[1]}</Link>
            <Link href={h("/work")}>{c.footer.work}</Link>
            <Link href={h("/about")}>{c.footer.about}</Link>
            <Link href={h("/reddit")}>{c.footer.guides}</Link>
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
        <div className="lp-wrap lp-transcript">
          <details>
            <summary>{c.transcript.title}</summary>
            <p>{c.transcript.lines}</p>
            {c.transcript.note ? <p className="lp-transcript-note">{c.transcript.note}</p> : null}
          </details>
        </div>
      </footer>

      <StickyCta label={c.sticky} />
      <Reveals />
    </div>
  );
}

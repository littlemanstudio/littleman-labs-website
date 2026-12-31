import Link from "next/link";
import Image from "next/image";
import "./landing.css";
import JsonLd from "../JsonLd";
import SiteLd from "../SiteLd";
import { Header, Reveals, StickyCta } from "./LandingClient";
import { Words, Arrow, BookBand, LandingFooter } from "./Landing";
import { landing } from "@/lib/landing";
import { pages } from "@/lib/pages";
import { Device, Examples } from "./Shots";
import { SHOTS, SHOT_KEYS, shotAlt } from "@/lib/shots";
import { SITE, localize, type LangCode } from "@/lib/site";

type P = { lang: LangCode };

/* Every inner page shares this frame: header with the menu, the page, the footer, the phone call bar. */
function Shell({ lang, crumb, path, children }: { lang: LangCode; crumb: string; path: string; children: React.ReactNode }) {
  const c = landing[lang];
  const nav = pages[lang].nav;
  const url = (p: string) => `${SITE.url}${localize(lang, p) === "/" ? "" : localize(lang, p)}`;
  const trail = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: nav.home, item: url("/") },
      { "@type": "ListItem", position: 2, name: crumb, item: url(path) },
    ],
  };
  return (
    <div className="lp">
      <SiteLd lang={lang} />
      <JsonLd data={trail} />
      <a className="lp-skip" href="#main">
        {c.skip}
      </a>
      <Header c={c} />
      <main id="main">{children}</main>
      <LandingFooter lang={lang} />
      <StickyCta label={c.sticky} />
      <Reveals />
    </div>
  );
}

function PageHead({ label, title, body }: { label: string; title: string; body?: string }) {
  return (
    <section className="lp-sec lp-pagehead">
      <div className="lp-wrap">
        <p className="lp-label lp-in" style={{ ["--d" as string]: "60ms" }}>
          {label}
        </p>
        <h1 className="lp-h1 lp-h1-in" style={{ ["--d" as string]: "120ms" }}>
          <Words text={title} />
        </h1>
        {body ? (
          <p className="lp-lead lp-in" style={{ ["--d" as string]: "420ms" }}>
            {body}
          </p>
        ) : null}
      </div>
    </section>
  );
}

function Rows({ title, rows }: { title?: string; rows: { t: string; d: string }[] }) {
  return (
    <section className="lp-sec lp-sec-tight">
      <div className="lp-wrap">
        {title ? (
          <p className="lp-label" data-r>
            {title}
          </p>
        ) : null}
        <ol className="lp-rows">
          {rows.map((r) => (
            <li key={r.t} data-r>
              <h2>{r.t}</h2>
              <p>{r.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Next({ lang, title, link, to }: { lang: LangCode; title: string; link: string; to: string }) {
  return (
    <section className="lp-sec lp-sec-tight">
      <div className="lp-wrap lp-next" data-r>
        <h2 className="lp-h3">{title}</h2>
        <Link className="lp-link" href={localize(lang, to)}>
          {link} <Arrow />
        </Link>
      </div>
    </section>
  );
}

/* ---------- /services ---------- */
export function ServicesBody({ lang }: P) {
  const c = landing[lang];
  const p = pages[lang];
  return (
    <Shell lang={lang} crumb={p.nav.services} path="/services">
      <PageHead label={p.services.label} title={p.services.title} body={p.services.body} />
      <Examples lang={lang} />
      <section className="lp-sec lp-sec-tight">
        <div className="lp-wrap">
          <div className="lp-rows">
            {[
              { s: c.system.web, to: "/services/websites" },
              { s: c.system.growth, to: "/services/ads" },
            ].map(({ s, to }) => (
              <article key={s.k} className="lp-row-big" data-r>
                <div>
                  <p className="lp-label">{s.k}</p>
                  <h2>{s.title}</h2>
                </div>
                <div>
                  <p>{s.body}</p>
                  <ul className="lp-points">
                    {s.points.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <Link className="lp-link lp-more" href={localize(lang, to)}>
                    {p.services.more} <Arrow />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="lp-sec lp-sec-tight">
        <div className="lp-wrap">
          <p className="lp-label" data-r>
            {c.process.label}
          </p>
          <h2 className="lp-h2" data-r>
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
      <BookBand lang={lang} title={p.services.closeTitle} body={p.services.closeBody} />
    </Shell>
  );
}

/* ---------- /services/websites and /services/ads ---------- */
export function ServiceBody({ lang, kind }: P & { kind: "websites" | "ads" }) {
  const p = pages[lang];
  const d = p[kind];
  return (
    <Shell lang={lang} crumb={d.label.split(" · ")[1] ?? d.label} path={`/services/${kind}`}>
      <PageHead label={d.label} title={d.title} body={d.body} />
      {kind === "websites" ? <Examples lang={lang} /> : null}
      <Rows title={d.rowsTitle} rows={d.rows} />
      <Next lang={lang} title={d.nextTitle} link={d.nextLink} to={d.nextTo} />
      <BookBand lang={lang} />
    </Shell>
  );
}

/* ---------- /work: every client site, with what was built ---------- */
export function WorkPageBody({ lang }: P) {
  const p = pages[lang];
  const w = p.work;
  return (
    <Shell lang={lang} crumb={p.nav.work} path="/work">
      <PageHead label={w.label} title={w.title} body={w.body} />
      <section className="lp-sec lp-sec-tight">
        <div className="lp-wrap">
          <div className="lp-work-page">
            {w.items.map((it, i) => {
              const k = SHOT_KEYS[i];
              return (
                <article key={it.n} className="lp-case-wide" data-r>
                  <div className="lp-case-media">
                    <a href={`https://${it.host}`} target="_blank" rel="noopener noreferrer" aria-label={`${it.n}: ${it.host}`} style={{ display: "block" }}>
                      <Device k={k} lang={lang} priority={i === 0} />
                    </a>
                    {SHOTS[k].mid ? (
                      <div className="lp-browser lp-frame lp-mid">
                        <Image src={SHOTS[k].mid!} alt={shotAlt(lang, k, "mid")} width={2400} height={1500} sizes="(min-width: 900px) 56vw, 92vw" />
                      </div>
                    ) : null}
                  </div>
                  <div>
                    <h2 className="lp-h3">{it.n}</h2>
                    <p className="lp-case-k">{it.k}</p>
                    <p className="lp-case-sub">{w.built}</p>
                    <ul className="lp-points">
                      {it.detail.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                    <a className="lp-link lp-more" href={`https://${it.host}`} target="_blank" rel="noopener noreferrer">
                      {it.host} <Arrow />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="lp-sec lp-sec-tight">
        <div className="lp-wrap">
          <p className="lp-label" data-r>
            {w.approachTitle}
          </p>
          <ul className="lp-points lp-points-wide" data-r>
            {w.approach.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>
      <BookBand lang={lang} title={w.closeTitle} body={w.closeBody} />
    </Shell>
  );
}

/* ---------- /about ---------- */
export function AboutPageBody({ lang }: P) {
  const c = landing[lang];
  const p = pages[lang];
  const a = p.about;
  return (
    <Shell lang={lang} crumb={p.nav.about} path="/about">
      <section className="lp-sec lp-pagehead">
        <div className="lp-wrap lp-about">
          <div className="lp-portrait lp-frame lp-in" style={{ ["--d" as string]: "120ms" }}>
            <Image src="/brand/allan-2.jpg" alt={c.about.alt} width={1080} height={1350} sizes="(min-width: 900px) 40vw, 90vw" priority fetchPriority="high" />
          </div>
          <div>
            <p className="lp-label lp-in" style={{ ["--d" as string]: "60ms" }}>
              {a.label}
            </p>
            <h1 className="lp-h1 lp-h1-in lp-h1-md" style={{ ["--d" as string]: "120ms" }}>
              <Words text={c.about.title} />
            </h1>
            <p className="lp-role lp-in" style={{ ["--d" as string]: "380ms" }}>
              {c.about.role}
            </p>
            <p className="lp-body lp-in" style={{ ["--d" as string]: "440ms" }}>
              {c.about.body}
            </p>
            <p className="lp-body lp-in" style={{ ["--d" as string]: "500ms" }}>
              {c.about.body2}
            </p>
          </div>
        </div>
      </section>
      <section className="lp-sec lp-sec-tight">
        <div className="lp-wrap">
          <p className="lp-label" data-r>
            {a.whoTitle}
          </p>
          <p className="lp-body lp-wide-body" data-r>
            {a.who}
          </p>
        </div>
      </section>
      <section className="lp-sec lp-sec-tight">
        <div className="lp-wrap">
          <p className="lp-label" data-r>
            {a.howTitle}
          </p>
          <ul className="lp-points lp-points-wide" data-r>
            {a.how.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>
      <Next lang={lang} title={a.closeTitle} link={a.closeLink} to="/work" />
      <BookBand lang={lang} />
    </Shell>
  );
}

/* ---------- /contact ---------- */
export function ContactPageBody({ lang }: P) {
  const p = pages[lang];
  const k = p.contact;
  return (
    <Shell lang={lang} crumb={p.nav.contact} path="/contact">
      <PageHead label={k.label} title={k.title} body={k.body} />
      <section className="lp-sec lp-sec-tight">
        <div className="lp-wrap lp-contact">
          <div data-r>
            <p className="lp-label">{k.callTitle}</p>
            <a className="lp-contact-big" href={`tel:${SITE.phoneTel}`}>
              {SITE.phoneLabel}
            </a>
            <a className="lp-link" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a className="lp-link" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
          </div>
          <div data-r style={{ ["--d" as string]: "90ms" }}>
            <p className="lp-label">{k.place}</p>
            <p className="lp-body">{k.placeNote}</p>
          </div>
        </div>
      </section>
      <BookBand lang={lang} />
    </Shell>
  );
}

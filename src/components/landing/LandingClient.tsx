"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "../LangProvider";
import { SITE, toEn, toEs } from "@/lib/site";
import { pages } from "@/lib/pages";
import type { LandingCopy } from "@/lib/landing";

const bookProps = SITE.booking ? ({ target: "_blank", rel: "noopener noreferrer" } as const) : {};
const bookHref = SITE.booking || "#agendar";

/* ---------- header: logo, page links, language, the call button, and the full screen menu ---------- */
export function Header({ c, hasForm = true }: { c: LandingCopy; hasForm?: boolean }) {
  const { setLang, lang } = useLang();
  const pathname = usePathname();
  const nav = pages[lang].nav;
  const [open, setOpen] = useState(false);
  const h = (p: string) => (lang === "en" ? toEn(p) : p);
  const here = toEs(pathname);
  const book = SITE.booking || (hasForm ? "#agendar" : `${h("/contact")}#agendar`);

  const items = [
    { to: "/services", label: nav.services },
    { to: "/work", label: nav.work },
    { to: "/about", label: nav.about },
    { to: "/contact", label: nav.contact },
  ];
  const isHere = (to: string) => here === to || here.startsWith(`${to}/`);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    const from = document.activeElement as HTMLElement | null;
    document.querySelector<HTMLElement>(".lp-menu-x")?.focus();
    return () => {
      from?.focus();
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <>
      <header className="lp-header">
        <Link className="lp-brand" href={h("/")} aria-label="Littleman Labs">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-outlined-96.png" alt="" width={40} height={36} />
          <span>Littleman Labs</span>
        </Link>
        <nav className="lp-nav" aria-label={nav.label}>
          {items.map((i) => (
            <Link key={i.to} href={h(i.to)} aria-current={isHere(i.to) ? "page" : undefined}>
              {i.label}
            </Link>
          ))}
        </nav>
        <div className="lp-header-r">
          <button className="lp-lang" type="button" onClick={() => setLang(lang === "en" ? "es" : "en")} aria-label={c.header.langLabel}>
            {c.header.lang}
          </button>
          <a className="lp-btn lp-btn-call lp-btn-sm" href={book} {...bookProps}>
            {c.header.book}
          </a>
          <button className="lp-burger" type="button" aria-label={nav.menu} aria-expanded={open} aria-controls="lp-menu" onClick={() => setOpen(true)}>
            <span />
          </button>
        </div>
      </header>

      <div id="lp-menu" className="lp-menu" data-open={open} aria-hidden={!open} inert={!open} role="dialog" aria-modal="true" aria-label={nav.label}>
        <div className="lp-menu-top">
          <span>Littleman Labs</span>
          <button className="lp-menu-x" type="button" aria-label={nav.close} onClick={() => setOpen(false)}>
            ×
          </button>
        </div>
        <nav className="lp-menu-links" aria-label={nav.label}>
          <Link href={h("/")}>{nav.home}</Link>
          {items.map((i) => (
            <Link key={i.to} href={h(i.to)}>
              {i.label}
            </Link>
          ))}
          <span className="lp-menu-subs">
            {nav.subs.map((sub) => (
              <Link key={sub.to} href={h(sub.to)}>
                {sub.label}
              </Link>
            ))}
          </span>
        </nav>
        <div className="lp-menu-foot">
          <button className="lp-lang" type="button" onClick={() => setLang(lang === "en" ? "es" : "en")} aria-label={c.header.langLabel}>
            {lang === "en" ? "Español" : "English"}
          </button>
          <a className="lp-btn lp-btn-call" href={book} onClick={() => setOpen(false)} {...bookProps}>
            {c.header.book}
          </a>
        </div>
      </div>
    </>
  );
}

/* ---------- the reel, full height: muted loop, sound on request, paused off screen ---------- */
export function HeroFilm({ c }: { c: LandingCopy }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [still, setStill] = useState(false);
  const stopped = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      v.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !stopped.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const pause = () => {
    const v = ref.current;
    if (!v) return;
    stopped.current = !still;
    setStill(!still);
    if (stopped.current) v.pause();
    else v.play().catch(() => {});
  };

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (still) {
      stopped.current = false;
      setStill(false);
      v.muted = false;
      setMuted(false);
      v.play().catch(() => {});
      return;
    }
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <figure className="lp-film">
      <video
        ref={ref}
        className="lp-video"
        src="/video/landing-reel.mp4"
        poster="/video/landing-reel-poster.webp"
        width={720}
        height={1280}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={c.hero.filmLabel}
      />
      <button type="button" className="lp-sound lp-pause" onClick={pause}>
        {still ? c.hero.play : c.hero.pause}
      </button>
      <button type="button" className="lp-sound" onClick={toggle} aria-pressed={!muted}>
        {muted || still ? c.hero.sound : c.hero.mute}
      </button>
    </figure>
  );
}

/* ---------- scroll reveals (fade and rise), skipped for reduced motion ---------- */
export function Reveals() {
  useEffect(() => {
    const root = document.querySelector(".lp");
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    root.classList.add("js");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    root.querySelectorAll("[data-r]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/* ---------- mobile bar: appears after the hero, hides when the booking section is on screen ---------- */
export function StickyCta({ label }: { label: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let past = false;
    let atBook = false;
    const apply = () => setShow(past && !atBook);
    const on = () => {
      past = window.scrollY > 560;
      apply();
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    const target = document.getElementById("agendar");
    const io = target
      ? new IntersectionObserver(([e]) => {
          atBook = e.isIntersecting;
          apply();
        })
      : null;
    if (target && io) io.observe(target);
    return () => {
      window.removeEventListener("scroll", on);
      io?.disconnect();
    };
  }, []);
  return (
    <div className="lp-sticky" data-show={show} aria-hidden={!show}>
      <a className="lp-btn lp-btn-call" href={bookHref} tabIndex={show ? 0 : -1} {...bookProps}>
        {label}
      </a>
    </div>
  );
}

/* ---------- ad attribution (GoHighLevel's form embed pattern) ----------
   Campaign tags from the link are kept in this browser for 30 days, first touch and last touch, so a visitor who
   comes back later without the tags is still credited to the ad that brought them. Only link tags, the landing path
   and the referring site are kept; nothing personal. */
const ATTR_KEY = "lm_attr_v1";
const ATTR_DAYS = 30;
const TAGS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
type Touch = Partial<Record<(typeof TAGS)[number], string>> & { at: number; landing?: string; referrer?: string };
type Attr = { first?: Touch; last?: Touch };

function readAttr(): Attr {
  try {
    const a = JSON.parse(localStorage.getItem(ATTR_KEY) ?? "null") as (Attr & { exp?: number }) | null;
    if (!a || (a.exp && Date.now() > a.exp)) return {};
    return a;
  } catch {
    return {};
  }
}

export function rememberAttribution() {
  try {
    const q = new URLSearchParams(window.location.search);
    const touch: Touch = { at: Date.now(), landing: window.location.pathname };
    for (const k of TAGS) if (q.get(k)) touch[k] = q.get(k)!.slice(0, 120);
    const external = document.referrer && !document.referrer.startsWith(window.location.origin) ? document.referrer.slice(0, 200) : "";
    if (external) touch.referrer = external;
    const tagged = TAGS.some((k) => touch[k]);
    if (!tagged && !external) return;
    const cur = readAttr();
    const next = { first: cur.first ?? touch, last: touch, exp: Date.now() + ATTR_DAYS * 86_400_000 };
    localStorage.setItem(ATTR_KEY, JSON.stringify(next));
  } catch {}
}

/* ---------- booking form: one question at a time, delivered by FormSubmit to info@littlemanlabs.com ----------
   FormSubmit always answers HTTP 200, so the real result is the JSON `success` field. The same fields can be
   posted to HubSpot or a CRM right after this request later; email stays as the backup.
   Only first-party cookies set after the visitor accepts tracking (_fbc, _fbp) are read, never stored by us. */
type Status = "idle" | "sending" | "success" | "error";
type StepKey = "message" | "phone" | "name";
const STEPS: StepKey[] = ["message", "phone", "name"];

function cookie(name: string) {
  const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return m ? decodeURIComponent(m[1]) : "";
}

export function BookForm({ c, lang }: { c: LandingCopy["book"]["form"]; lang: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Record<StepKey, string>>({ message: "", phone: "", name: "" });
  const [problem, setProblem] = useState("");
  const [honey, setHoney] = useState("");
  const field = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) field.current?.focus({ preventScroll: true });
  }, [step]);

  useEffect(() => rememberAttribution(), []);

  const key = STEPS[step];
  const last = step === STEPS.length - 1;
  const done = status === "success";

  function check(k: StepKey) {
    const v = values[k].trim();
    if (k === "message" && v.length < 3) return c.needMsg;
    if (k === "phone" && v.replace(/\D/g, "").length < 7) return c.needPhone;
    if (k === "name" && v.length < 2) return c.needName;
    return "";
  }

  async function send() {
    if (honey) return;
    setStatus("sending");
    const q = new URLSearchParams(window.location.search);
    const data = new FormData();
    data.append("_subject", "New booking request from littlemanlabs.com (landing)");
    data.append("_template", "table");
    data.append("_captcha", "false");
    data.append("name", values.name.trim());
    data.append("phone", values.phone.trim());
    data.append("message", values.message.trim());
    data.append("page_language", lang);
    data.append("page", window.location.pathname);
    const attr = readAttr();
    const lastTouch = attr.last ?? attr.first;
    for (const k of TAGS) {
      const v = q.get(k) ?? lastTouch?.[k];
      if (v) data.append(k, v);
    }
    if (attr.first?.utm_source) data.append("first_utm_source", attr.first.utm_source);
    if (attr.first?.utm_campaign) data.append("first_utm_campaign", attr.first.utm_campaign);
    if (attr.first?.landing) data.append("landing", attr.first.landing);
    const ref = document.referrer || lastTouch?.referrer || "";
    if (ref) data.append("referrer", ref);
    const fbc = cookie("_fbc");
    const fbp = cookie("_fbp");
    if (fbc) data.append("fbc", fbc);
    if (fbp) data.append("fbp", fbp);
    // Two deliveries at once: the CRM (the request becomes a contact with a call-back task) and the email backup.
    // The visitor sees success when either one lands, so a request is never lost because one service is down.
    const crm = fetch(SITE.crmEndpoint, { method: "POST", body: data })
      .then((r) => r.ok)
      .catch(() => false);
    const mail = fetch(SITE.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: data })
      .then(async (res) => {
        const json = await res.json();
        return res.ok && String(json?.success).toLowerCase() !== "false";
      })
      .catch(() => false);
    try {
      const [inCrm, byMail] = await Promise.all([crm, mail]);
      if (!inCrm && !byMail) throw new Error("delivery failed");
      setStatus("success");
      setValues({ message: "", phone: "", name: "" });
      setStep(0);
      const fbq = (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq;
      if (fbq) fbq("track", "Lead");
    } catch {
      setStatus("error");
    }
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const msg = check(key);
    setProblem(msg);
    if (msg) return;
    if (!last) {
      moved.current = true;
      setStep(step + 1);
      return;
    }
    send();
  }

  function back() {
    moved.current = true;
    setProblem("");
    setStep(step - 1);
  }

  function onChange(v: string) {
    setValues((cur) => ({ ...cur, [key]: v }));
    if (problem) setProblem("");
    if (status === "error") setStatus("idle");
  }

  const label = key === "message" ? c.msg : key === "phone" ? c.phone : c.name;
  const hint = key === "message" ? c.msgHint : key === "phone" ? c.phoneHint : "";

  return (
    <form className="lp-form" onSubmit={onSubmit} aria-busy={status === "sending"} noValidate>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} value={honey} onChange={(e) => setHoney(e.target.value)} />
      {!done && (
        <>
          <div className="lp-meter" aria-hidden="true">
            <span>{c.step.replace("{n}", String(step + 1)).replace("{t}", String(STEPS.length))}</span>
            <i>
              <b style={{ transform: `scaleX(${(step + 1) / STEPS.length})` }} />
            </i>
          </div>
          <div className="lp-field">
            <label htmlFor="lp-step">{label}</label>
            {key === "message" ? (
              <textarea
                key={key}
                id="lp-step"
                ref={field as unknown as React.RefObject<HTMLTextAreaElement>}
                value={values.message}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    e.currentTarget.form?.requestSubmit();
                  }
                }}
                aria-describedby="lp-note"
                aria-invalid={!!problem}
                rows={3}
              />
            ) : (
              <input
                key={key}
                id="lp-step"
                ref={field}
                value={values[key]}
                onChange={(e) => onChange(e.target.value)}
                type={key === "phone" ? "tel" : "text"}
                inputMode={key === "phone" ? "tel" : "text"}
                autoComplete={key === "phone" ? "tel" : "name"}
                placeholder={key === "phone" ? c.phonePlaceholder : ""}
                aria-describedby="lp-note"
                aria-invalid={!!problem}
              />
            )}
            <p className="lp-note" id="lp-note" data-state={problem ? "error" : "idle"} role={problem ? "alert" : undefined}>
              {problem || hint}
            </p>
          </div>
          <div className="lp-form-row">
            <button className="lp-btn lp-btn-call" type="submit" disabled={status === "sending"}>
              {status === "sending" ? c.sending : last ? c.send : c.next}
            </button>
            {step > 0 && (
              <button className="lp-text-btn" type="button" onClick={back} disabled={status === "sending"}>
                {c.back}
              </button>
            )}
          </div>
        </>
      )}
      <p className="lp-status" role="status" aria-live="polite" data-state={status}>
        {status === "success" ? c.success : status === "error" ? c.error : ""}
      </p>
      <div className="lp-alt">
        <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
          {c.whatsapp}
        </a>
        <a href={`tel:${SITE.phoneTel}`}>
          {c.call} {SITE.phoneLabel}
        </a>
      </div>
    </form>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "../LangProvider";
import { SITE } from "@/lib/site";
import type { LandingCopy } from "@/lib/landing";

const bookProps = SITE.booking ? ({ target: "_blank", rel: "noopener noreferrer" } as const) : {};
/* On the landing page the Book button scrolls to the form; on the legal pages it goes back to it. */
const bookLink = (lang: string, home: boolean) => SITE.booking || (home ? "#agendar" : `${lang === "en" ? "/en" : "/"}#agendar`);
const bookHref = SITE.booking || "#agendar";

/* ---------- header: logo, language, one button ---------- */
export function Header({ c }: { c: LandingCopy }) {
  const { setLang, lang } = useLang();
  const pathname = usePathname();
  const home = pathname === "/" || pathname === "/en";
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className="lp-header" data-solid={solid}>
      <Link className="lp-brand" href={lang === "en" ? "/en" : "/"} aria-label="Littleman Labs">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo-outlined-96.png" alt="" width={40} height={36} />
        <span>Littleman Labs</span>
      </Link>
      <div className="lp-header-r">
        <button className="lp-lang" type="button" onClick={() => setLang(lang === "en" ? "es" : "en")} aria-label={c.header.langLabel}>
          {c.header.lang}
        </button>
        <a className="lp-btn lp-btn-navy lp-btn-sm" href={bookLink(lang, home)} {...bookProps}>
          {c.header.book}
        </a>
      </div>
    </header>
  );
}

/* ---------- the reel, full height: muted loop, sound on request, paused off screen ---------- */
export function HeroFilm({ c }: { c: LandingCopy }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [still, setStill] = useState(false);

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
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (still) {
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
      <a className="lp-btn lp-btn-navy" href={bookHref} tabIndex={show ? 0 : -1} {...bookProps}>
        {label}
      </a>
    </div>
  );
}

/* ---------- Littleman crawls along the page: a jointed cut-out of the logo, stride tied to scroll ----------
   The pose is a function of how far you have scrolled (the keyframes below are paused and offset with a
   negative delay), so he steps when you scroll, turns around when you scroll up, and settles into a planted
   pose a moment after you stop. Position on the line = scroll progress. Decorative only (aria-hidden). */
const CRAWL_LAYERS = ["shin", "farArm", "torso", "nearArm", "head"] as const;
const STRIDE = 240; /* px of scroll per full crawl cycle */

export function Crawler() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ph = 0;
    let lastY = window.scrollY;
    let dir = 1;
    let raf = 0;
    let idle = 0;
    let settle = 0;

    const place = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / max));
      const fig = el.querySelector<HTMLElement>(".lp-crawl-fig");
      const w = fig ? fig.offsetWidth : 72;
      const pad = 12;
      const x = pad + p * (window.innerWidth - w - pad * 2);
      el.style.setProperty("--x", `${x.toFixed(1)}px`);
      el.style.setProperty("--fill", `${(x + w * 0.5).toFixed(1)}px`);
      el.style.setProperty("--ph", String(((ph % 1) + 1) % 1));
    };
    const onScroll = () => {
      cancelAnimationFrame(settle);
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      if (dy !== 0) {
        dir = dy > 0 ? 1 : -1;
        el.dataset.dir = String(dir);
        if (!still) ph += Math.abs(dy) / STRIDE;
      }
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; place(); });
      window.clearTimeout(idle);
      if (!still) idle = window.setTimeout(rest, 220);
    };
    /* ease the cycle to the nearest planted pose (phase 0) once scrolling stops */
    const rest = () => {
      const from = ph;
      const to = Math.round(ph);
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 420);
        const e = 1 - Math.pow(1 - k, 3);
        ph = from + (to - from) * e;
        place();
        if (k < 1) settle = requestAnimationFrame(step);
      };
      settle = requestAnimationFrame(step);
    };
    place();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", place);
      window.clearTimeout(idle);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(settle);
    };
  }, []);

  return (
    <div className="lp-crawl" ref={root} data-dir="1" aria-hidden="true">
      <span className="lp-crawl-line" />
      <span className="lp-crawl-fig">
        <span className="lp-crawl-flip">
          <span className="cr-body">
            {CRAWL_LAYERS.map((l) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={l} className={`cr-l cr-${l}`} src={`/brand/crawl/${l}.png`} alt="" width={512} height={458} draggable={false} />
            ))}
          </span>
        </span>
      </span>
    </div>
  );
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
    for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) if (q.get(k)) data.append(k, q.get(k) as string);
    if (document.referrer) data.append("referrer", document.referrer);
    const fbc = cookie("_fbc");
    const fbp = cookie("_fbp");
    if (fbc) data.append("fbc", fbc);
    if (fbp) data.append("fbp", fbp);
    try {
      const res = await fetch(SITE.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: data });
      const json = await res.json();
      if (!res.ok || String(json?.success).toLowerCase() === "false") throw new Error("delivery failed");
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
              />
            )}
            <p className="lp-note" id="lp-note" data-state={problem ? "error" : "idle"} role={problem ? "alert" : undefined}>
              {problem || hint}
            </p>
          </div>
          <div className="lp-form-row">
            <button className="lp-btn lp-btn-navy" type="submit" disabled={status === "sending"}>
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

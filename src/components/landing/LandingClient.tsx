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

/* ---------- the reel inside a phone frame: muted loop, sound on request, paused off screen ---------- */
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
      <div className="lp-phone">
        <span className="lp-island" aria-hidden="true" />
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
      </div>
      <button type="button" className="lp-sound" onClick={toggle} aria-pressed={!muted}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5 6 9H3v6h3l5 4V5z" />
          {muted ? <path d="m16 9 5 6m0-6-5 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
        </svg>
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
              <button className="lp-btn lp-btn-ghost" type="button" onClick={back} disabled={status === "sending"}>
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

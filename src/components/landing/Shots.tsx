import Image from "next/image";
import { SHOTS, SHOT_KEYS, shotAlt, type ShotKey } from "@/lib/shots";
import type { LangCode } from "@/lib/site";

/* A moving strip of real client work. It repeats once so the loop never shows a gap, pauses on hover and
   turns into a plain scrollable row when the visitor prefers reduced motion. Decorative: the Work page has the text. */
export function Strip({ lang, start = 0 }: { lang: LangCode; start?: number }) {
  const seq: { src: string; alt: string; phone: boolean }[] = [];
  const keys = [...SHOT_KEYS.slice(start % 4), ...SHOT_KEYS.slice(0, start % 4)];
  for (const k of keys) {
    seq.push({ src: SHOTS[k].hero, alt: shotAlt(lang, k, "hero"), phone: false });
    if (SHOTS[k].mid) seq.push({ src: SHOTS[k].mid!, alt: shotAlt(lang, k, "mid"), phone: false });
  }
  return (
    <div className="lp-strip" aria-hidden="true">
      <div className="lp-strip-track">
        {[0, 1].map((r) =>
          seq.map((s, i) => (
            <figure key={`${r}-${i}`} className={s.phone ? "is-phone" : undefined}>
              <Image src={s.src} alt="" width={s.phone ? 1170 : 2400} height={s.phone ? 2532 : 1500} sizes={s.phone ? "20vw" : "(min-width: 900px) 50vw, 90vw"} loading={r === 0 && i < 3 ? "eager" : "lazy"} />
            </figure>
          )),
        )}
      </div>
    </div>
  );
}

/* A computer screen with the phone view laid over its corner. */
export function Device({ k, lang, sizes = "(min-width: 900px) 56vw, 92vw", priority = false }: { k: ShotKey; lang: LangCode; sizes?: string; priority?: boolean }) {
  const s = SHOTS[k];
  return (
    <div className="lp-device">
      <div className="lp-browser lp-frame">
        <Image src={s.hero} alt={shotAlt(lang, k, "hero")} width={2400} height={1500} sizes={sizes} priority={priority} fetchPriority={priority ? "high" : undefined} />
      </div>
      <div className="lp-device-phone lp-frame">
        <Image src={s.phone} alt={shotAlt(lang, k, "phone")} width={1170} height={2532} sizes="14vw" />
      </div>
    </div>
  );
}

/* All four phone views side by side. */
export function PhoneRow({ lang, label }: { lang: LangCode; label?: string }) {
  return (
    <div className="lp-phones">
      {label ? <p className="lp-label">{label}</p> : null}
      <div className="lp-phones-row">
        {SHOT_KEYS.map((k, i) => (
          <figure key={k} className="lp-frame" data-r style={{ ["--d" as string]: `${i * 80}ms` }}>
            <Image src={SHOTS[k].phone} alt={shotAlt(lang, k, "phone")} width={1170} height={2532} sizes="(min-width: 900px) 22vw, 44vw" />
          </figure>
        ))}
      </div>
    </div>
  );
}

/* Two plain desktop views, no motion: a quiet way to show the work on the service pages. */
export function Examples({ lang }: { lang: LangCode }) {
  const keys: ShotKey[] = ["agave", "dental"];
  return (
    <section className="lp-sec lp-sec-tight">
      <div className="lp-wrap lp-examples">
        {keys.map((k) => (
          <a key={k} className="lp-browser lp-frame" href={`https://${SHOTS[k].host}`} target="_blank" rel="noopener noreferrer" aria-label={`${SHOTS[k].name[lang]}: ${SHOTS[k].host}`}>
            <Image src={SHOTS[k].hero} alt={shotAlt(lang, k, "hero")} width={2400} height={1500} sizes="(min-width: 900px) 46vw, 92vw" />
          </a>
        ))}
      </div>
    </section>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function timecode(ms: number) {
  const f = Math.floor((ms % 1000) / (1000 / 24));
  const t = Math.floor(ms / 1000);
  return [Math.floor(t / 3600), Math.floor(t / 60) % 60, t % 60, f].map((n) => String(n).padStart(2, "0")).join(":");
}

export function Timecode() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (reduced()) return;
    const t0 = performance.now();
    const id = window.setInterval(() => {
      if (ref.current) ref.current.textContent = timecode(performance.now() - t0);
    }, 84);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span ref={ref} className="lg-tc" aria-hidden="true">
      00:00:00:00
    </span>
  );
}

/* Terminal opening: types the command, types the welcome line, then fades. Once per visit, any tap skips it. */
export function Loader({ cmd, line }: { cmd: string; line: string }) {
  const [state, setState] = useState<"run" | "out" | "gone">("run");
  const [a, setA] = useState("");
  const [b, setB] = useState("");

  useEffect(() => {
    const root = document.documentElement;
    let seen = false;
    try {
      seen = sessionStorage.getItem("lg-seen") === "1";
    } catch {}
    if (seen || reduced()) {
      setState("gone");
      root.classList.add("lg-go");
      return;
    }
    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    for (let i = 1; i <= cmd.length; i++) at(120 + i * 26, () => setA(cmd.slice(0, i)));
    const start = 120 + cmd.length * 26 + 220;
    for (let i = 1; i <= line.length; i++) at(start + i * 34, () => setB(line.slice(0, i)));
    const done = () => {
      timers.forEach(clearTimeout);
      setState("out");
      root.classList.add("lg-go");
      try {
        sessionStorage.setItem("lg-seen", "1");
      } catch {}
      window.setTimeout(() => setState("gone"), 800);
    };
    at(start + line.length * 34 + 620, done);
    window.addEventListener("pointerdown", done, { once: true });
    window.addEventListener("keydown", done, { once: true });
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("pointerdown", done);
      window.removeEventListener("keydown", done);
    };
  }, [cmd, line]);

  if (state === "gone") return null;
  const typingCmd = a.length < cmd.length;
  return (
    <div className="lg-loader" data-out={state === "out"} aria-hidden="true">
      <div className="lg-term">
        <div className="lg-term-top">
          <span>LITTLEMANLABS.COM</span>
          <span>
            <i className="lg-rec" /> <Timecode />
          </span>
        </div>
        <p>
          <span>$</span> {a}
          {!typingCmd && <b>ok</b>}
        </p>
        <p className="lg-term-big">
          <span>&gt;</span> {b}
          <i className="lg-caret" />
        </p>
        <div className="lg-bar">
          <i style={{ transform: `scaleX(${(a.length + b.length) / (cmd.length + line.length)})` }} />
        </div>
      </div>
    </div>
  );
}

/* Curved reel: a cylinder seen from inside. Each screenshot is cut into vertical strips so it bends. */
export function Reel({ images, label }: { images: string[]; label: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const st = stage.current!;
    const rg = ring.current!;
    const STRIPS = 10;
    const FILL = 0.94;
    let R = 1000;
    let step = 44;
    let reach = 80;
    let view = 3;
    let angle = 0;
    let target = 0;
    let speed = 0.004;
    let raf = 0;
    let on = true;
    let last = performance.now();
    let drag: number | null = null;
    let pool: { k: number | null; strips: HTMLElement[] }[] = [];
    const mod = (x: number, m: number) => ((x % m) + m) % m;
    const still = reduced();

    function place() {
      const f = Math.round(angle / step);
      for (let k = f - view; k <= f + view; k++) {
        const slot = pool[mod(k, pool.length)];
        if (slot.k !== k) {
          slot.k = k;
          const src = images[mod(k, images.length)];
          slot.strips.forEach((el, s) => {
            const a = k * step + (-FILL / 2 + (s + 0.5) / STRIPS * FILL) * step;
            el.style.transform = `rotateY(${-a}deg) translateZ(${-R}px)`;
            el.style.backgroundImage = `url(${src})`;
          });
        }
      }
      // strips far outside the screen project to enormous sizes, so they are switched off
      pool.forEach((slot) => {
        if (slot.k === null) return;
        slot.strips.forEach((el, s) => {
          const rel = slot.k! * step - angle + (-FILL / 2 + (s + 0.5) / STRIPS * FILL) * step;
          el.style.visibility = Math.abs(rel) < reach ? "visible" : "hidden";
        });
      });
      rg.style.transform = `rotateY(${angle}deg)`;
    }

    function layout() {
      const W = st.clientWidth;
      const phone = W < 700;
      R = phone ? W * 1.55 : Math.max(520, Math.min(W * 0.8, 1300));
      const P = R * (phone ? 0.38 : 0.6);
      step = phone ? 58 : 44;
      const chord = 2 * R * Math.sin(((step * Math.PI) / 180) * FILL / STRIPS / 2);
      const width = chord * STRIPS;
      const height = (width * 9) / 16;
      let max = 0;
      for (let q = 1; q < 110; q++) {
        const r = (q * Math.PI) / 180;
        const depth = P + R * Math.cos(r);
        if (depth <= P * 0.08 || (R * Math.sin(r) * P) / depth > W / 2) break;
        max = q;
      }
      reach = max + 14;
      view = Math.ceil(max / step) + 1;
      speed = ((phone ? 28 : 42) * (360 / (2 * Math.PI * R)) * ((P + R) / P)) / 1000;
      st.style.perspective = `${Math.round(P)}px`;
      st.style.height = `${Math.round((height * P) / (P + R * Math.cos((max * Math.PI) / 180)) + 24)}px`;
      rg.replaceChildren();
      pool = Array.from({ length: view * 2 + 1 }, () => ({
        k: null,
        strips: Array.from({ length: STRIPS }, (_, s) => {
          const el = document.createElement("i");
          Object.assign(el.style, {
            width: `${chord + 2}px`,
            height: `${height}px`,
            marginLeft: `${-(chord + 2) / 2}px`,
            marginTop: `${-height / 2}px`,
            backgroundSize: `${width + 2}px ${height + 2}px`,
            backgroundPosition: `${-s * chord}px -1px`,
          });
          if (s === 0) el.style.borderRadius = "20px 0 0 20px";
          if (s === STRIPS - 1) el.style.borderRadius = "0 20px 20px 0";
          rg.appendChild(el);
          return el;
        }),
      }));
      place();
    }

    function tick(now: number) {
      const dt = Math.min(50, now - last);
      last = now;
      if (on) {
        if (drag === null && !still) target += speed * dt;
        angle += (target - angle) * 0.085;
        place();
      }
      raf = requestAnimationFrame(tick);
    }

    layout();
    raf = requestAnimationFrame(tick);
    let y = window.scrollY;
    const onScroll = () => {
      const dy = window.scrollY - y;
      y = window.scrollY;
      if (!still) target += dy * 0.03;
    };
    const down = (e: PointerEvent) => {
      drag = e.clientX;
    };
    const move = (e: PointerEvent) => {
      if (drag === null) return;
      target -= (e.clientX - drag) * 0.12;
      drag = e.clientX;
    };
    const up = () => {
      drag = null;
    };
    let width = st.clientWidth;
    const resize = () => {
      if (st.clientWidth !== width) {
        width = st.clientWidth;
        layout();
      }
    };
    const io = new IntersectionObserver(([e]) => (on = e.isIntersecting), { rootMargin: "100px" });
    io.observe(st);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize);
    st.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      st.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [images]);

  return (
    <div ref={stage} className="lg-reel" role="img" aria-label={label}>
      <div ref={ring} className="lg-ring" />
    </div>
  );
}

const ICONS = [
  "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 0 0-4-10Z",
  "M4 5h16v11H9l-5 4Z",
  "M4 20l4-1 11-11-3-3L5 16Z",
  "M12 4a3 3 0 0 1 3 3v4a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3ZM6 11a6 6 0 0 0 12 0M12 17v3",
  "M12 3l9 5-9 5-9-5ZM3 13l9 5 9-5",
  "M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4",
  "M6 3v15h15M3 6h15v15",
  "M5 6V4h14v2M12 4v16M9 20h6",
];
const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const CENTER = [
  ICONS[5],
  "M5 5v14M12 5v14M19 5v14M3 9h4M10 15h4M17 8h4",
  "M12 3c3 2 5 6 4 11h-8C7 9 9 5 12 3ZM8 14l-3 4h4M16 14l3 4h-4M12 8v2",
];
/* resting places around the headline, in percent of the screen; the middle stays clear */
const SPOTS = [
  [6, 13], [24, 8], [43, 15], [61, 7], [80, 14], [4, 42], [86, 41], [9, 74], [27, 83], [46, 76], [66, 84], [84, 72],
];
const DOTS = [
  [16, 29], [33, 25], [68, 27], [82, 29], [20, 63], [36, 69], [62, 66], [78, 61],
];

/* Scroll passage: idea, build, launch. Screens float in, then a black wake rises and covers the page. */
export function Passage({ lines, a, b }: { lines: readonly string[]; a: string[]; b: string[] }) {
  const sec = useRef<HTMLElement>(null);

  useEffect(() => {
    const s = sec.current!;
    if (reduced()) {
      s.classList.add("lg-still");
      return;
    }
    const q = <T extends Element>(sel: string) => Array.from(s.querySelectorAll<T & HTMLElement>(sel));
    const stage = q(".lg-pz-stage")[0];
    const roll = q(".lg-pz-lines")[0];
    const mid = q(".lg-pz-mid")[0];
    const A = q(".lg-a");
    const B = q(".lg-b");
    const marks = q(".lg-pz-mark");
    const wake = q(".lg-wake")[0];
    const floor = q(".lg-floor")[0];
    let to = 0;
    let at = -1;
    let raf = 0;
    let last = 0;

    const float = (els: HTMLElement[], p: number, inAt: number, outA: number, outB: number) =>
      els.forEach((el, k) => {
        const d = (((k * 7) % els.length) / els.length) * 0.09;
        const v = smooth(inAt + d, inAt + d + 0.07, p) * (1 - smooth(outA, outB, p));
        el.style.opacity = String(v);
        el.style.visibility = v ? "visible" : "hidden";
        el.style.transform = `translate3d(0,${(1 - v) * 28 - (p - inAt) * (k % 3 ? 40 : 90)}px,0) scale(${0.84 + v * 0.16})`;
      });

    function paint(p: number) {
      const turn = smooth(0.3, 0.38, p) + smooth(0.54, 0.62, p);
      roll.style.transform = `translate3d(0,${(-turn * 100) / 3}%,0)`;
      mid.style.opacity = String(1 - smooth(0.78, 0.86, p));
      marks[0].style.opacity = String(1 - smooth(0.29, 0.35, p));
      marks[1].style.opacity = String(smooth(0.33, 0.39, p) * (1 - smooth(0.53, 0.59, p)));
      float(A, p, 0.02, 0.24, 0.31);
      float(B, p, 0.37, 0.5, 0.56);
      const w = clamp((p - 0.66) / 0.3);
      const H = stage.clientHeight;
      const tip = 100 - (1 - Math.pow(1 - clamp(w / 0.6), 3)) * 120;
      const base = 100 - smooth(0, 0.5, w) * 13 - smooth(0.5, 1, w) * 105;
      wake.style.visibility = floor.style.visibility = w > 0 ? "visible" : "hidden";
      wake.style.transform = `translate3d(0,${(base / 100) * H - H}px,0) scaleY(${(base - tip) / 100})`;
      floor.style.transform = `translate3d(0,${(base / 100) * H - 1}px,0)`;
      const rest = H / 2 + 62;
      marks[2].style.opacity = String(smooth(0.57, 0.63, p) * (w > 0 ? smooth(0.02, 0.12, tip / 100) : 1));
      marks[2].style.transform = w > 0 ? `translate3d(0,${Math.min(0, (tip / 100) * H - 18 - rest)}px,0)` : "none";
    }

    function frame(now: number) {
      const dt = Math.min(64, now - last);
      last = now;
      at += (to - at) * (1 - Math.exp(-dt / 90));
      if (Math.abs(to - at) < 0.0004) at = to;
      paint(at);
      raf = at !== to ? requestAnimationFrame(frame) : 0;
    }
    function read() {
      const r = s.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      to = clamp(-r.top / total);
      if (at < 0) {
        at = to;
        paint(at);
      } else if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    }
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  const cards = (list: string[], group: string) =>
    SPOTS.map(([x, y], i) => (
      <i key={group + i} className={`lg-f lg-card ${group}`} style={{ left: `${x}%`, top: `${y}%`, backgroundImage: `url(${list[i % list.length]})`, ["--w" as string]: `${i % 3 === 0 ? 11 : 9}vw` }} />
    ));
  const dots = (group: string, shift: number) =>
    DOTS.map(([x, y], i) => (
      <span key={group + i} className={`lg-f lg-chip ${group}`} style={{ left: `${x}%`, top: `${y}%` }}>
        <Icon d={ICONS[(i + shift) % ICONS.length]} />
      </span>
    ));

  return (
    <section ref={sec} className="lg-pz" aria-label={lines.join(". ")}>
      <div className="lg-pz-stage">
        <div aria-hidden="true">
          {cards(a, "lg-a")}
          {dots("lg-a", 0)}
          {cards(b, "lg-b")}
          {dots("lg-b", 4)}
        </div>
        <svg className="lg-wake" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 100C32 100 48 72 50 0C52 72 68 100 100 100Z" />
        </svg>
        <i className="lg-floor" aria-hidden="true" />
        <div className="lg-pz-mid" aria-hidden="true">
          <div className="lg-pz-window">
            <div className="lg-pz-lines">
              {lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
          </div>
        </div>
        <div className="lg-pz-marks" aria-hidden="true">
          {CENTER.map((d) => (
            <span key={d} className="lg-pz-mark">
              <Icon d={d} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Adds .lg-in to every [data-g] as it enters the screen; touch screens open folders as they reach the middle. */
export function GalleryReveals() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("lg-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-g]").forEach((el) => io.observe(el));
    let mid: IntersectionObserver | undefined;
    if (window.matchMedia("(hover: none)").matches) {
      mid = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("lg-open", e.isIntersecting)), { rootMargin: "-35% 0px -35% 0px" });
      document.querySelectorAll(".lg-piece").forEach((el) => mid!.observe(el));
    }
    // header turns dark once the black wake or the black room is behind it
    const head = () => {
      const night = document.querySelector(".lg-night")!.getBoundingClientRect();
      const pz = document.querySelector(".lg-pz")!.getBoundingClientRect();
      const covered = pz.top < 0 && -pz.top / (pz.height - window.innerHeight) > 0.93;
      document.documentElement.classList.toggle("lg-dark-head", covered || night.top < 64);
    };
    head();
    window.addEventListener("scroll", head, { passive: true });
    return () => {
      window.removeEventListener("scroll", head);
      document.documentElement.classList.remove("lg-dark-head");
      io.disconnect();
      mid?.disconnect();
    };
  }, []);
  return null;
}

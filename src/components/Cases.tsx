"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import type { Dict } from "@/content/dictionaries";
import { CASES, type Case } from "@/content/cases";
import { useMedia } from "@/lib/useMedia";
import { useReduceMotion } from "@/lib/reducedMotion";
import { Reveal, Title } from "./Reveal";

// Width/height ratio of each frame's screen.
const BROWSER = 16 / 10;
const PHONE = 9 / 19;

// Full-page screenshot that scrolls inside its frame. With `travel` = 1 it reaches the end.
function Shot({
  src,
  alt,
  ratio,
  screen,
  travel,
  progress,
  move,
  sizes,
}: {
  src: string;
  alt: string;
  ratio: number;
  screen: number;
  travel: number;
  progress: MotionValue<number>;
  move: boolean;
  sizes: string;
}) {
  // Portion of the screenshot that fits on the screen: used to work out how far it can move without leaving a gap.
  const visible = ratio / screen;
  const end = `-${(travel * (1 - visible) * 100).toFixed(2)}%`;
  const y = useTransform(progress, [0.1, 0.9], ["0%", end]);
  return (
    <picture>
      <source type="image/avif" srcSet={`${src}.avif`} sizes={sizes} />
      <motion.img
        src={`${src}.webp`}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="case-shot"
        style={{ y: move ? y : 0, aspectRatio: String(ratio) }}
      />
    </picture>
  );
}

function Devices({
  c,
  t,
  progress,
  move,
  phoneLift,
}: {
  c: Case;
  t: Dict;
  progress: MotionValue<number>;
  move: boolean;
  phoneLift?: MotionValue<number>;
}) {
  const base = `/casos/${c.id}`;
  return (
    <div className="case-devices">
      <div className="case-browser">
        <div className="case-browser-bar" aria-hidden="true">
          <span className="case-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="case-url">{c.domain}</span>
        </div>
        <div className="case-screen" style={{ aspectRatio: String(BROWSER) }}>
          <Shot
            src={`${base}/web-escritorio`}
            alt={t.cases.desktopAlt.replace("{name}", c.name)}
            ratio={c.shots.desktop}
            screen={BROWSER}
            travel={c.travel}
            progress={progress}
            move={move}
            sizes="(min-width: 900px) 52vw, 92vw"
          />
        </div>
      </div>
      <motion.div className="case-phone" style={phoneLift ? { y: phoneLift } : undefined}>
        <div className="case-screen" style={{ aspectRatio: String(PHONE) }}>
          <Shot
            src={`${base}/web-celular`}
            alt={t.cases.mobileAlt.replace("{name}", c.name)}
            ratio={c.shots.mobile}
            screen={PHONE}
            travel={1}
            progress={progress}
            move={move}
            sizes="(min-width: 900px) 15vw, 34vw"
          />
        </div>
      </motion.div>
    </div>
  );
}

function Info({ c, t }: { c: Case; t: Dict }) {
  const copy = t.cases.items[c.id];
  return (
    <div className="case-info">
      <h3 className={`case-name ${c.wordmark ? "has-wordmark" : ""}`}>
        {c.wordmark ? (
          <>
            <img src={c.logo} alt="" width={Math.round(34 * c.logoRatio)} height={34} />
            <span>{c.name}</span>
          </>
        ) : (
          <img src={c.logo} alt={c.name} width={Math.round(34 * c.logoRatio)} height={34} />
        )}
      </h3>
      <p className="case-meta">
        {copy.meta}, {c.year}
      </p>
      <p className="case-text">{copy.text}</p>
      <h4 className="case-label">{t.cases.did}</h4>
      <ul className="case-did">
        {copy.did.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <div className="case-foot">
        <a className="btn case-btn" href={c.url} target="_blank" rel="noopener">
          {t.cases.visit}
          <span className="sr-only"> {c.domain} ({t.cases.newTab})</span>
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M5 11 11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <ul className="case-palette" aria-label={t.cases.palette}>
          {c.palette.map((p) => (
            <li key={p.hex} style={{ background: p.hex }} title={`${p.name} ${p.hex}`}>
              <span className="sr-only">
                {p.name} {p.hex}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// One case: on desktop it stays pinned while the client's site scrolls by itself inside the browser
// and the phone. On mobile it isn't pinned: the screenshots move while the case passes through the viewport.
function CaseStudy({ c, t }: { c: Case; t: Dict }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReduceMotion();
  const desktop = useMedia("(min-width: 900px)");
  const pinned = desktop && !reduce;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: pinned ? ["start start", "end end"] : ["start 0.85", "end 0.15"],
  });
  // Entrance: the frames settle while the case rises to the top edge.
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const lift = useTransform(enter, [0, 1], [90, 0]);
  const phoneLift = useTransform(enter, [0, 1], [180, 0]);
  const tilt = useTransform(enter, [0, 1], [14, 0]);
  const vars = {
    "--case-bg": c.theme.bg,
    "--case-fg": c.theme.fg,
    "--case-soft": c.theme.soft,
    "--case-line": c.theme.line,
    "--case-accent": c.theme.accent,
  } as React.CSSProperties;

  return (
    <article ref={ref} className={`case ${pinned ? "is-pinned" : ""}`} style={vars} aria-label={c.name}>
      <div className="case-stage wrap">
        <Info c={c} t={t} />
        <motion.div className="case-visual" style={pinned ? { y: lift, rotateX: tilt } : undefined}>
          <Devices c={c} t={t} progress={scrollYProgress} move={!reduce} phoneLift={pinned ? phoneLift : undefined} />
          {pinned && (
            <div className="case-progress" aria-hidden="true">
              <motion.span style={{ scaleX: scrollYProgress }} />
            </div>
          )}
        </motion.div>
      </div>
    </article>
  );
}

export default function Cases({ t }: { t: Dict }) {
  return (
    <section id="clientes" className="cases" aria-labelledby="cases-title">
      <div className="cases-head wrap">
        <Title id="cases-title" line1={t.cases.line1} line2={t.cases.line2} />
        <Reveal>
          <p className="lead">{t.cases.text}</p>
        </Reveal>
      </div>
      {CASES.map((c) => (
        <CaseStudy key={c.id} c={c} t={t} />
      ))}
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/content/dictionaries";
import { FOOD_ANCHOR, type FoodPlace } from "@/content/gallery";
import Picture, { photoRatio } from "./Picture";
import { Reveal, Title } from "./Reveal";
import Bleed from "./Bleed";

// Food as a "menu" of places, built to grow one chapter per client.
// Desktop: the title and an index of places stay sticky on the left while the chapters scroll on the right;
// the index marks the chapter in view. Mobile: each chapter is a header plus a horizontal swipe row,
// so a new client adds roughly one screen instead of a long grid.

const chapterId = (id: string) => `${FOOD_ANCHOR}-${id}`;

function Shot({ id, t, open, sizes }: { id: string; t: Dict; open: (id: string) => void; sizes: string }) {
  return (
    <figure className="food-shot" style={{ "--ratio": photoRatio(id) } as React.CSSProperties}>
      <button className="photo-btn" onClick={() => open(id)} aria-label={`${t.work.open}: ${t.photos[id]}`}>
        <Bleed>
          <Picture id={id} alt={t.photos[id]} sizes={sizes} />
        </Bleed>
      </button>
      <figcaption className="m-cap">{t.photos[id]}</figcaption>
    </figure>
  );
}

// Splits the photos after the cover into columns. Three portraits go side by side in one row;
// anything else becomes two staggered columns, each photo going to the shorter one.
function layout(photos: string[]) {
  const [first, ...rest] = photos;
  const cover = photoRatio(first) > 1.2 ? first : null;
  const body = cover ? rest : photos;
  if (body.length % 3 === 0 && body.every((id) => photoRatio(id) < 1)) {
    return { cover, cols: [0, 1, 2].map((c) => body.filter((_, i) => i % 3 === c)) };
  }
  const cols: string[][] = [[], []];
  const heights = [0, 0.35]; // the second column starts lower: the stagger
  for (const id of body) {
    const c = heights[0] <= heights[1] ? 0 : 1;
    cols[c].push(id);
    heights[c] += 1 / photoRatio(id);
  }
  return { cover, cols };
}

function Chapter({ place, t, open }: { place: FoodPlace; t: Dict; open: (id: string) => void }) {
  const copy = t.work.food.places[place.id];
  const { cover, cols } = layout(place.photos);
  return (
    <article id={chapterId(place.id)} className="food-chapter" aria-labelledby={`${chapterId(place.id)}-title`}>
      <Reveal className="food-chapter-head">
        <h4 id={`${chapterId(place.id)}-title`} className="food-chapter-name">
          {copy.name}
        </h4>
        <p className="food-chapter-place">{copy.place}</p>
        <p className="food-chapter-text">{copy.text}</p>
      </Reveal>
      <div className={`food-shots food-shots--${cols.length}`}>
        {cover && <Shot id={cover} t={t} open={open} sizes="(min-width: 900px) 55vw, 80vw" />}
        <div className="food-cols">
          {cols.map((ids, i) => (
            <div key={i} className="food-col">
              {ids.map((id) => (
                <Shot key={id} id={id} t={t} open={open} sizes={`(min-width: 900px) ${cols.length === 3 ? 18 : 27}vw, 60vw`} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Food({ t, places, open }: { t: Dict; places: FoodPlace[]; open: (id: string) => void }) {
  const [active, setActive] = useState(places[0]?.id);
  const ref = useRef<HTMLDivElement>(null);

  // The chapter crossing the middle of the screen is the active one in the index.
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id.slice(FOOD_ANCHOR.length + 1) as FoodPlace["id"]);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    root.querySelectorAll(".food-chapter").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id={FOOD_ANCHOR} className="food wrap" aria-labelledby="food-title">
      <div className="food-aside">
        <Title id="food-title" as="h3" line1={t.work.food.title} />
        <Reveal>
          <p className="lead">{t.work.food.text}</p>
        </Reveal>
        <nav className="food-index" aria-label={t.work.food.indexLabel}>
          <ol>
            {places.map((p) => {
              const copy = t.work.food.places[p.id];
              return (
                <li key={p.id}>
                  <a href={`#${chapterId(p.id)}`} aria-current={active === p.id ? "true" : undefined}>
                    <span className="food-index-name">{copy.name}</span>
                    <span className="food-index-leader" aria-hidden="true" />
                    <span className="food-index-place">{copy.place}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
      <div ref={ref} className="food-chapters">
        {places.map((p) => (
          <Chapter key={p.id} place={p} t={t} open={open} />
        ))}
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import type { Dict } from "@/content/dictionaries";
import Hero from "./Hero";

// No intro screen: the page is usable from the very first moment
// and the landscape assembles in under a second.
export default function Opening({ t }: { t: Dict }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return <Hero t={t} ready={ready} />;
}

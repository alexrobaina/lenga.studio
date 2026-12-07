// Seeded pseudo-random generator: the same result on the server and in the browser
// (needed so the illustrations don't change between the static HTML and hydration).
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const round = (n: number, d = 1) => Math.round(n * 10 ** d) / 10 ** d;

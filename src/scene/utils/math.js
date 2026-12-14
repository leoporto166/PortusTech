export function lerp(a, b, t) { return a + (b - a) * t; }
export function clamp01(t) { return Math.max(0, Math.min(1, t)); }
export function easeInOut(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
export function easeOut(t) { return 1 - (1 - t) * (1 - t); }
export function easeIn(t) { return t * t; }
/** Gerador pseudoaleatório com semente: a cena sai igual a cada carregamento. */
export function rnd(seed) {
  var s = seed;
  return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

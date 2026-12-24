import {
  BedDouble,
  CalendarRange,
  DoorOpen,
  MapPin,
  UtensilsCrossed,
  Waves,
} from "lucide-react";

export const FILM_WEBM_LARGE =
  "https://cdn.21st.dev/assets/mirror/34/3498d12907e4dfba681c054a5aaebc46deed0fa51e9cc58adbfd7d96e86c425d.webm";
export const FILM_MP4_LARGE =
  "https://cdn.21st.dev/assets/mirror/8a/8a1a09c935d9e62af10e30c8cdfab2025876d518cd21aad9aea55dfc8fa36566.mp4";
export const FILM_WEBM =
  "https://cdn.21st.dev/assets/mirror/b5/b53eca8efc99193bfbd09e482a9d86aa86b44ddffd5c1be467511364b1a11d9f.webm";
export const FILM_MP4 =
  "https://cdn.21st.dev/assets/mirror/b6/b6a771ced9b5a916301cafa6cef4ba34f59775ebbc70b42f268158c25a08512a.mp4";
export const WIDE = "(min-width: 1000px)";
export const POSTER =
  "https://cdn.21st.dev/assets/mirror/d8/d8ed81c5636e431eb2c1417528f68ce48ee2688c45ece4b52814a6892a213060.webp";
export const H264_LARGE = 'video/mp4; codecs="avc1.640032"';
export const H264 = 'video/mp4; codecs="avc1.64001f"';

export const NAV = { brand: "Mahal", number: "/ 01", place: "Rajasthan, India" };

export const STATEMENT = ["Some places", "are meant to", "slow you down."];

export const FACTS = [
  { title: "Location", value: "Rajasthan · India", Icon: MapPin },
  { title: "Season", value: "October to March", Icon: CalendarRange },
  { title: "Residence", value: "12 rooms", Icon: BedDouble },
] as const;

export const HOUSE = {
  kicker: "The palace",
  title: { before: "Built around one long line of ", italic: "water." },
  text: "Mahal was built in 1784 as a winter court and has taken guests since 2019. The gate closes at dusk. After that the courtyard belongs to the people staying.",
};

export const STAY = {
  kicker: "Stay",
  title: { before: "Rooms on the water, dinner under the ", italic: "arches." },
  cta: "Check availability",
};

export const ROOMS = [
  {
    image:
      "https://cdn.21st.dev/assets/mirror/4f/4ff64198d8ab147f39a5ed8e2e9c06b49b01028c61c3d4869eb941dcbd9dcd11.webp",
    alt: "The stone gate house at dusk, the pool visible through its arch",
    Icon: DoorOpen,
    art: "Four suites",
    title: "The Gate House",
    text: "Above the entrance, with a roof terrace that faces the sunset over the old town.",
  },
  {
    image:
      "https://cdn.21st.dev/assets/mirror/41/41184d71781138b8a4df7f3a435e5fd325712e07b477daa3a25573c3218db17a.webp",
    alt: "The long pool between trees, with lit arches at its far end",
    Icon: Waves,
    art: "Eight rooms",
    title: "The Pool Rooms",
    text: "Each one opens straight onto the water. The pool stays lit until midnight.",
  },
  {
    image:
      "https://cdn.21st.dev/assets/mirror/5c/5c567befff1841e46cfe6ea534d12912237ba32e43a80f4d267e7864e9a3d870.webp",
    alt: "Low sofas under the arcade beside the pool, lanterns lit",
    Icon: UtensilsCrossed,
    art: "Dinner at eight",
    title: "The Courtyard",
    text: "One table under the arches, one menu, written each morning from the garden.",
  },
] as const;

export type Beat = { enter: readonly [number, number]; exit: readonly [number, number] };

const SHOWN = [-1, -0.5] as const;
const NEVER = [2, 2] as const;

export const BEATS = {
  nav: { enter: SHOWN, exit: NEVER },
  kicker: { enter: SHOWN, exit: [0.16, 0.205] },
  title: { enter: SHOWN, exit: [0.168, 0.22] },
  noteNumber: { enter: [0.315, 0.345], exit: [0.405, 0.45] },
  noteText: { enter: [0.322, 0.355], exit: [0.41, 0.458] },
  row1: { enter: [0.545, 0.57], exit: [0.71, 0.748] },
  row2: { enter: [0.57, 0.595], exit: [0.71, 0.748] },
  row3: { enter: [0.595, 0.62], exit: [0.71, 0.748] },
  brand: { enter: [0.55, 0.575], exit: [0.71, 0.748] },
  kicker2: { enter: [0.845, 0.87], exit: NEVER },
  title2: { enter: [0.852, 0.885], exit: NEVER },
  cta: { enter: [0.875, 0.905], exit: NEVER },
} satisfies Record<string, Beat>;

export type Name = keyof typeof BEATS;

export const FRAME_RATE = 24;
export const HALT = 7.89;

const TRAVEL: readonly (readonly [number, number])[] = [
  [0, 0],
  [0.2, 1.15],
  [0.32, 2.45],
  [0.44, 2.85],
  [0.54, 4.1],
  [0.74, 5.48],
  [0.84, 6.87],
  [0.95, HALT],
];
export const FILM_END = TRAVEL[TRAVEL.length - 1]![0];

const TANGENTS = (() => {
  const n = TRAVEL.length;
  const d: number[] = [];
  for (let i = 0; i < n - 1; i += 1) {
    d.push((TRAVEL[i + 1]![1] - TRAVEL[i]![1]) / (TRAVEL[i + 1]![0] - TRAVEL[i]![0]));
  }
  const m = new Array<number>(n);
  m[0] = d[0]!;
  m[n - 1] = d[n - 2]!;
  for (let i = 1; i < n - 1; i += 1) m[i] = d[i - 1]! * d[i]! <= 0 ? 0 : (d[i - 1]! + d[i]!) / 2;
  for (let i = 0; i < n - 1; i += 1) {
    const a = m[i]! / d[i]!;
    const b = m[i + 1]! / d[i]!;
    const q = a * a + b * b;
    if (q > 9) {
      const t = 3 / Math.sqrt(q);
      m[i] = t * a * d[i]!;
      m[i + 1] = t * b * d[i]!;
    }
  }
  return m;
})();

export const filmTime = (p: number) => {
  if (p >= FILM_END) return HALT;
  let i = 0;
  while (i < TRAVEL.length - 2 && p > TRAVEL[i + 1]![0]) i += 1;
  const [x0, y0] = TRAVEL[i]!;
  const [x1, y1] = TRAVEL[i + 1]!;
  const h = x1 - x0;
  const t = Math.min(1, Math.max(0, (p - x0) / h));
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    (2 * t3 - 3 * t2 + 1) * y0 +
    (t3 - 2 * t2 + t) * h * TANGENTS[i]! +
    (-2 * t3 + 3 * t2) * y1 +
    (t3 - t2) * h * TANGENTS[i + 1]!
  );
};

export const ZOOM = 0.055;
export const HUB = 4;

export const DUSK: (Beat & { coverage: number })[] = [
  { enter: [0.29, 0.33], exit: [0.44, 0.49], coverage: 0.2 },
  { enter: [0.8, 0.87], exit: NEVER, coverage: 0.34 },
];

export const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const arrive = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3));
export const walk = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
export const driveOn = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * (1.6 - 0.6 * t));

export const GRAIN = { bright: 0.034, dark: 0.056, tile: 256 };

export const grainTile = () => {
  const c = document.createElement("canvas");
  c.width = GRAIN.tile;
  c.height = GRAIN.tile;
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  const image = ctx.createImageData(GRAIN.tile, GRAIN.tile);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const bright = Math.random() < 0.5;
    const value = bright ? 255 : 0;
    d[i] = value;
    d[i + 1] = value;
    d[i + 2] = value;
    d[i + 3] = Math.round(Math.random() * (bright ? GRAIN.bright : GRAIN.dark) * 255);
  }
  ctx.putImageData(image, 0, 0);
  return c.toDataURL("image/png");
};

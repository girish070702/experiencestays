import { walk } from "./arrival-palace-data";

const SOUND = {
  birds:
    "https://cdn.21st.dev/assets/mirror/7a/7af382ed61b923aa25a9e8440ebb1612f78fc381113433a1584695442f67ee93.mp3",
  fountain:
    "https://cdn.21st.dev/assets/mirror/6e/6ea75a04a1d2964bee05e6daf24e7553253872305de253c379514d64784c2130.mp3",
  water:
    "https://cdn.21st.dev/assets/mirror/60/6007a02e1f8e559126c9c8f86f06f63b3a2f57cd1c6dc6ad1a52c0241468892e.mp3",
  room:
    "https://cdn.21st.dev/assets/mirror/30/309081f512bb443e92c1296013146c579b45334d30ac70ad58e323823c95898f.mp3",
  crickets:
    "https://cdn.21st.dev/assets/mirror/0a/0a742e7664efd3335d8af4b0cb0c45076f1fee3b460e5da8d4a8a75daed9679e.mp3",
} as const;

const CALLS = [
  "https://cdn.21st.dev/assets/mirror/1a/1aee8e33751c07a4b1d46d08c0955d4eb7f3f40e705c5caea0e8a8e16ea62518.mp3",
  "https://cdn.21st.dev/assets/mirror/d4/d4b6bf9be056f8e8516ab1a83c6d5bc733be7a885b83968484685935c32a0f1d.mp3",
] as const;

const PEACOCK =
  "https://cdn.21st.dev/assets/mirror/70/7081f15bbc778cb5568df9f2647574fd35c552634804a46f1c5b5045c845e604.mp3";
const GATE =
  "https://cdn.21st.dev/assets/mirror/99/99f7816b647ad80c5f8c189edf9b7a755e054352ddab9715d8ff7315cfcf73f9.mp3";

export const GATE_TIME = 2.8;
const TIP = { birds: 0.9, fountain: 0.45, water: 0.3, room: 0.75, crickets: 0.32 } as const;

type Track = keyof typeof SOUND;
export type Mix = Record<Track, number> & { muffled: number };

export type Anlage = {
  set: (m: Mix) => void;
  gate: () => void;
  toggle: (soundOn: boolean) => void;
  setVisible: (yes: boolean) => void;
  close: () => void;
};

export const KLANG = {
  fountain: [
    [2.5, 0],
    [4, 0.55],
    [5.25, 0.9],
    [7.9, 1],
  ],
  birds: [
    [0, 1],
    [2.65, 0.85],
    [4.4, 0.45],
    [7.9, 0.35],
  ],
  water: [
    [2.2, 0],
    [4, 0.8],
    [5.25, 1],
  ],
  room: [
    [0, 0.15],
    [3.5, 0.2],
    [5.25, 0.55],
  ],
  crickets: [
    [4.4, 0],
    [5.9, 0.7],
    [7.9, 1],
  ],
  muffled: [
    [2.6, 0],
    [3.2, 0.45],
    [3.9, 0],
  ],
} as const;

export const curve = (points: readonly (readonly [number, number])[], u: number) => {
  if (u <= points[0]![0]) return points[0]![1];
  for (let i = 0; i < points.length - 1; i += 1) {
    const [x0, y0] = points[i]!;
    const [x1, y1] = points[i + 1]!;
    if (u <= x1) return y0 + (y1 - y0) * walk((u - x0) / (x1 - x0));
  }
  return points[points.length - 1]![1];
};

const bounds = (b: AudioBuffer) => {
  const d = b.getChannelData(0);
  let a = 0;
  while (a < Math.min(d.length, 6000) && Math.abs(d[a]!) < 1e-4) a += 1;
  let e = d.length - 1;
  while (e > d.length - 6000 && e > a && Math.abs(d[e]!) < 1e-4) e -= 1;
  return [a / b.sampleRate, (e + 1) / b.sampleRate] as const;
};

export const buildSound = (): Anlage | null => {
  const Ctx =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  const ctx = new Ctx();
  const sum = ctx.createGain();
  sum.gain.value = 0;
  sum.connect(ctx.destination);

  const muffled = ctx.createBiquadFilter();
  muffled.type = "lowpass";
  muffled.frequency.value = 16000;
  muffled.Q.value = 0.4;
  muffled.connect(sum);

  const tracks: Record<Track, GainNode> = {
    birds: ctx.createGain(),
    fountain: ctx.createGain(),
    water: ctx.createGain(),
    room: ctx.createGain(),
    crickets: ctx.createGain(),
  };
  tracks.birds.connect(muffled);
  tracks.fountain.connect(muffled);
  tracks.water.connect(muffled);
  tracks.crickets.connect(muffled);
  tracks.room.connect(sum);
  for (const g of Object.values(tracks)) g.gain.value = 0;

  let calls: AudioBuffer[] = [];
  let soundOn = false;
  let onScreen = true;
  let peacock: AudioBuffer | null = null;
  let air: AudioBuffer | null = null;
  let nextCall = 0;
  let nextPeacock = 0;
  let sleep = 0;
  const alt: Mix = { birds: -1, fountain: -1, water: -1, room: -1, crickets: -1, muffled: -1 };

  const loadBuffer = async (url: string) => {
    const reply = await fetch(url);
    return ctx.decodeAudioData(await reply.arrayBuffer());
  };
  void Promise.all([...Object.values(SOUND), ...CALLS, PEACOCK, GATE].map(loadBuffer))
    .then((puffer) => {
      (Object.keys(SOUND) as Track[]).forEach((track, i) => {
        const b = puffer[i]!;
        const [a, e] = bounds(b);
        const q = ctx.createBufferSource();
        q.buffer = b;
        q.loop = true;
        q.loopStart = a;
        q.loopEnd = e;
        q.connect(tracks[track]);
        q.start(0, a + Math.random() * (e - a));
      });
      calls = puffer.slice(Object.keys(SOUND).length, -2);
      peacock = puffer[puffer.length - 2] ?? null;
      air = puffer[puffer.length - 1] ?? null;
    })
    .catch(() => {});

  const updateLevel = () => {
    const loud = soundOn && onScreen;
    window.clearTimeout(sleep);
    if (loud && ctx.state !== "running") void ctx.resume();
    sum.gain.setTargetAtTime(loud ? 1 : 0, ctx.currentTime, loud ? 0.6 : 0.2);
    if (!loud) sleep = window.setTimeout(() => void ctx.suspend(), 1200);
  };

  const call = (strength: number, b = calls[Math.floor(Math.random() * calls.length)]) => {
    if (!b) return;
    const q = ctx.createBufferSource();
    q.buffer = b;
    q.playbackRate.value = 0.93 + Math.random() * 0.14;
    const g = ctx.createGain();
    g.gain.value = (0.3 + Math.random() * 0.35) * strength;
    q.connect(g);
    if (typeof ctx.createStereoPanner === "function") {
      const side = ctx.createStereoPanner();
      side.pan.value = (Math.random() * 2 - 1) * 0.75;
      g.connect(side);
      side.connect(muffled);
    } else {
      g.connect(muffled);
    }
    q.start();
  };

  return {
    set(m) {
      if (!soundOn || ctx.state !== "running") return;
      const current = ctx.currentTime;
      for (const track of Object.keys(SOUND) as Track[]) {
        if (Math.abs(m[track] - alt[track]) < 0.01) continue;
        alt[track] = m[track];
        tracks[track].gain.setTargetAtTime(m[track] * TIP[track], current, 0.35);
      }
      if (Math.abs(m.muffled - alt.muffled) >= 0.01) {
        alt.muffled = m.muffled;
        muffled.frequency.setTargetAtTime(16000 * Math.pow(900 / 16000, m.muffled), current, 0.35);
      }
      const clock = performance.now();
      if (calls.length && m.birds > 0.35 && clock > nextCall) {
        if (nextCall) call(m.birds);
        nextCall = clock + 3500 + Math.random() * 6500;
      }
      if (peacock && m.fountain > 0.4 && clock > nextPeacock) {
        if (nextPeacock) call(0.55, peacock);
        nextPeacock = clock + 16000 + Math.random() * 20000;
      }
    },
    gate() {
      if (!soundOn || !air || ctx.state !== "running") return;
      const q = ctx.createBufferSource();
      q.buffer = air;
      const g = ctx.createGain();
      g.gain.value = 0.7;
      q.connect(g);
      g.connect(sum);
      q.start();
    },
    toggle(yes) {
      soundOn = yes;
      updateLevel();
    },
    setVisible(yes) {
      onScreen = yes;
      updateLevel();
    },
    close() {
      window.clearTimeout(sleep);
      void ctx.close();
    },
  };
};

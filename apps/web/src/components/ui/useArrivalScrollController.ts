import { type MutableRefObject, useEffect } from 'react';
import {
  arrive,
  BEATS,
  clamp,
  driveOn,
  DUSK,
  FILM_END,
  filmTime,
  FRAME_RATE,
  HALT,
  HUB,
  type Name,
  walk,
  ZOOM,
} from './arrival-palace-data';
import { type Anlage, curve, GATE_TIME, KLANG } from './arrival-palace-audio';

interface ScrollControllerRefs {
  calm: boolean;
  segment: MutableRefObject<HTMLDivElement | null>;
  frameBox: MutableRefObject<HTMLDivElement | null>;
  film: MutableRefObject<HTMLVideoElement | null>;
  cta: MutableRefObject<HTMLButtonElement | null>;
  arrow: MutableRefObject<HTMLSpanElement | null>;
  blende: MutableRefObject<HTMLDivElement | null>;
  parts: MutableRefObject<Partial<Record<Name, HTMLElement | null>>>;
  anlage: MutableRefObject<Anlage | null>;
}

export function useArrivalScrollController({
  calm,
  segment,
  frameBox,
  film,
  cta,
  arrow,
  blende,
  parts,
  anlage,
}: ScrollControllerRefs) {
  useEffect(() => {
    if (calm) return;
    const el = segment.current;
    const image = frameBox.current;
    if (!el || !image) return;
    const v = film.current;

    let kicked = false;
    const wake = () => {
      if (kicked || !v) return;
      v.muted = true;
      v.defaultMuted = true;
      v.setAttribute('muted', '');
      const run = v.play();
      if (!run) return;
      run
        .then(() => {
          kicked = true;
          v.pause();
        })
        .catch(() => {});
    };
    wake();
    window.addEventListener('touchend', wake, { passive: true });
    window.addEventListener('pointerup', wake, { passive: true });

    const pointer = { x: 0, y: 0, shown: false };
    const remember = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.shown = true;
    };
    const forget = () => {
      pointer.shown = false;
    };
    window.addEventListener('pointermove', remember, { passive: true });
    window.addEventListener('pointerleave', forget);

    const last = new WeakMap<HTMLElement, Record<string, string>>();
    const write = (targetEl: HTMLElement, property: string, value: string) => {
      let alt = last.get(targetEl);
      if (!alt) last.set(targetEl, (alt = {}));
      if (alt[property] === value) return;
      alt[property] = value;
      targetEl.style.setProperty(property, value);
    };

    const set = (name: Name, p: number, travel = 18) => {
      const target = parts.current[name];
      if (!target) return;
      const t = BEATS[name];
      const enter = arrive(clamp((p - t.enter[0]) / (t.enter[1] - t.enter[0])));
      const exit = walk(clamp((p - t.exit[0]) / (t.exit[1] - t.exit[0])));
      const visibility = enter * (1 - exit);
      const blur = (1 - enter) * 3 + exit * 1.5;
      write(target, 'opacity', visibility.toFixed(3));
      write(target, 'transform', `translate3d(0, ${((1 - enter) * travel - exit * 8).toFixed(2)}px, 0)`);
      write(target, 'filter', blur < 0.01 ? 'none' : `blur(${blur.toFixed(2)}px)`);
      write(target, 'visibility', visibility < 0.002 ? 'hidden' : 'visible');
    };

    let frame = 0;
    let running = false;
    let erst = true;
    let actual = 0;
    let angle = 0;
    let lastZoom = '';
    let zoomActual = 0;
    let lastTime = 0;
    let gateReady = true;
    let lastGate = Number.POSITIVE_INFINITY;

    const beat = (current: number) => {
      if (!running) return;
      frame = requestAnimationFrame(beat);
      const dt = lastTime ? Math.min(64, current - lastTime) : 16.7;
      lastTime = current;
      const follow = 1 - Math.pow(1 - 0.12, dt / 16.7);

      const high = image.clientHeight;
      const r = el.getBoundingClientRect();
      if (r.bottom < -high * 0.3 || r.top > window.innerHeight * 1.3) return;
      const ctaRect = cta.current?.getBoundingClientRect();

      const range = Math.max(1, r.height - high);
      const goal = clamp(-r.top / range);
      if (erst) {
        actual = goal;
        erst = false;
      }
      actual += (goal - actual) * follow;
      if (Math.abs(goal - actual) < 0.0004) actual = goal;
      const p = actual;

      const time = filmTime(p);
      const imageTime = Math.min((Math.floor(time * FRAME_RATE) + 0.5) / FRAME_RATE, HALT);

      if (gateReady && time >= GATE_TIME && lastGate < GATE_TIME) {
        anlage.current?.gate();
        gateReady = false;
      }
      if (time < GATE_TIME - 0.6) gateReady = true;
      lastGate = time;

      if (v) {
        if (v.readyState >= 1 && !v.seeking && Math.abs(v.currentTime - imageTime) > 0.03) {
          v.currentTime = imageTime;
        }
        const zoomTarget = clamp((-r.top - FILM_END * range) / ((1 - FILM_END) * range + high));
        zoomActual += (zoomTarget - zoomActual) * follow;
        if (Math.abs(zoomTarget - zoomActual) < 0.0004) zoomActual = zoomTarget;
        const z = driveOn(zoomActual);
        const size = `translate3d(0, ${(-HUB * z).toFixed(2)}px, 0) scale(${(1 + ZOOM * z).toFixed(4)})`;
        if (size !== lastZoom) {
          v.style.transform = size;
          lastZoom = size;
        }
      }

      (['nav', 'kicker', 'title', 'noteNumber', 'noteText', 'row1', 'row2', 'row3', 'brand', 'kicker2', 'title2', 'cta'] as const).forEach(
        (n) => set(n, p, n === 'title' ? 22 : n === 'title2' || n.startsWith('row') ? 20 : 14),
      );

      anlage.current?.set({
        birds: curve(KLANG.birds, time),
        fountain: curve(KLANG.fountain, time),
        water: curve(KLANG.water, time),
        room: curve(KLANG.room, time),
        crickets: curve(KLANG.crickets, time),
        muffled: curve(KLANG.muffled, time),
      });

      const dark = blende.current;
      if (dark) {
        let coverage = 0;
        for (const d of DUSK) {
          const enter = walk(clamp((p - d.enter[0]) / (d.enter[1] - d.enter[0])));
          const exit = walk(clamp((p - d.exit[0]) / (d.exit[1] - d.exit[0])));
          coverage = Math.max(coverage, enter * (1 - exit) * d.coverage);
        }
        write(dark, 'opacity', coverage.toFixed(3));
      }

      const arrowEl = arrow.current;
      if (arrowEl && ctaRect && ctaRect.width > 0) {
        let target = 0;
        if (pointer.shown) {
          const dx = pointer.x - (ctaRect.left + ctaRect.width / 2);
          const dy = pointer.y - (ctaRect.top + ctaRect.height / 2);
          const nah = 1 - clamp((Math.hypot(dx, dy) - ctaRect.width / 2) / 340);
          target = nah > 0 ? (Math.atan2(dy, dx) * 180) / Math.PI : 0;
          target *= nah;
        }
        let travel = target - angle;
        while (travel > 180) travel -= 360;
        while (travel < -180) travel += 360;
        angle += travel * 0.1;
        write(arrowEl, 'transform', `rotate(${angle.toFixed(2)}deg)`);
      }
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(beat);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    let inImage = false;
    const audible = () => anlage.current?.setVisible(inImage && !document.hidden);
    const awake = new IntersectionObserver(
      ([entry]) => {
        inImage = !!entry?.isIntersecting;
        if (inImage) start();
        else pause();
        audible();
      },
      { rootMargin: '35% 0px' },
    );
    awake.observe(el);
    document.addEventListener('visibilitychange', audible);

    return () => {
      awake.disconnect();
      document.removeEventListener('visibilitychange', audible);
      pause();
      window.removeEventListener('pointermove', remember);
      window.removeEventListener('pointerleave', forget);
      window.removeEventListener('touchend', wake);
      window.removeEventListener('pointerup', wake);
    };
  }, [calm, segment, frameBox, film, cta, arrow, blende, parts, anlage]);
}

'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import './arrival-palace-scroll.css';
import {
  FILM_MP4,
  FILM_MP4_LARGE,
  FILM_WEBM,
  FILM_WEBM_LARGE,
  grainTile,
  H264,
  H264_LARGE,
  type Name,
  NAV,
  POSTER,
  STATEMENT,
  WIDE,
} from './arrival-palace-data';
import { type Anlage, buildSound } from './arrival-palace-audio';
import { useArrivalScrollController } from './useArrivalScrollController';

export function ArrivalPalaceScroll() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const calm = !!reduce;
  const segment = useRef<HTMLDivElement>(null);
  const frameBox = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const cta = useRef<HTMLButtonElement>(null);
  const arrow = useRef<HTMLSpanElement>(null);
  const blende = useRef<HTMLDivElement>(null);
  const grain = useRef<HTMLDivElement>(null);
  const parts = useRef<Partial<Record<Name, HTMLElement | null>>>({});
  const anlage = useRef<Anlage | null>(null);
  const [sound, setSound] = useState(false);
  const [heard, setHeard] = useState(false);
  const lane = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const hold = useCallback(
    (name: Name) => (el: HTMLElement | null) => {
      parts.current[name] = el;
    },
    [],
  );

  const toggleSound = () => {
    if (!anlage.current) anlage.current = buildSound();
    const fresh = !sound;
    anlage.current?.toggle(fresh);
    setSound(fresh);
    if (fresh) setHeard(true);
  };
  useEffect(() => () => anlage.current?.close(), []);

  useEffect(() => {
    const el = grain.current;
    if (!el) return;
    const tile = grainTile();
    if (!tile) return;
    const side = 256 / (window.devicePixelRatio || 1);
    el.style.backgroundImage = `url(${tile})`;
    el.style.backgroundSize = `${side}px ${side}px`;
  }, []);

  useArrivalScrollController({ calm, segment, frameBox, film, cta, arrow, blende, parts, anlage });

  return (
    <section className="arrival-palace-scroll" aria-label="Experience Stays Architectural Arrival">
      <div className="aps-segment" ref={segment}>
        <div className="aps-frame" ref={frameBox}>
          <video
            ref={film}
            className="aps-film"
            poster={POSTER}
            preload={calm ? 'none' : 'auto'}
            muted
            playsInline
            disablePictureInPicture
            aria-label="A slow camera move across a forecourt, through a stone gate and along a long water pool towards a palace facade at dusk"
          >
            <source src={FILM_MP4_LARGE} type={H264_LARGE} media={WIDE} />
            <source src={FILM_WEBM_LARGE} type="video/webm" media={WIDE} />
            <source src={FILM_MP4} type={H264} />
            <source src={FILM_WEBM} type="video/webm" />
          </video>
          <div className="aps-veil" aria-hidden />
          <div className="aps-dusk" ref={blende} aria-hidden />
          <nav className="aps-nav" data-aps ref={hold('nav')}>
            <span className="aps-nav-brand">
              {NAV.brand}
              <i>{NAV.number}</i>
            </span>
            <span className="aps-nav-place">{NAV.place}</span>
            {calm ? (
              <span />
            ) : (
              <button type="button" className="aps-nav-menue aps-sound" aria-pressed={sound} onClick={toggleSound}>
                {!heard ? (
                  <>
                    Best with sound
                    <ArrowUpRight className="aps-sound-arrow" size={13} strokeWidth={1.5} aria-hidden />
                  </>
                ) : sound ? (
                  <>
                    <Volume2 size={13} strokeWidth={1.5} aria-hidden />
                    Sound on
                  </>
                ) : (
                  <>
                    <VolumeX size={13} strokeWidth={1.5} aria-hidden />
                    Sound off
                  </>
                )}
              </button>
            )}
          </nav>

          <div className="aps-stage">
            <div className="aps-opening">
              <p className="aps-kicker" data-aps ref={hold('kicker')}>
                <span className="aps-rein">A place beyond time</span>
              </p>
              <h2 className="aps-title" data-aps ref={hold('title')}>
                <span className="aps-rein">Enter slowly.</span>
              </h2>
            </div>
            <div className="aps-note">
              <p className="aps-note-number" data-aps ref={hold('noteNumber')}>
                01 / The arrival
              </p>
              <p className="aps-note-text" data-aps ref={hold('noteText')}>
                Architecture shaped by light, water and silence.
              </p>
            </div>
            <p className="aps-statement">
              {STATEMENT.map((row, i) => (
                <span key={row} data-aps ref={hold(i === 0 ? 'row1' : i === 1 ? 'row2' : 'row3')}>
                  {row}
                </span>
              ))}
            </p>
            <p className="aps-brand" data-aps ref={hold('brand')}>
              <b>02</b> / The courtyard
            </p>
            <div className="aps-target">
              <div className="aps-target-word">
                <p className="aps-kicker" data-aps ref={hold('kicker2')}>
                  Arrivals from 4 pm
                </p>
                <h2 className="aps-title" data-aps ref={hold('title2')}>
                  Discover the palace.
                </h2>
              </div>
              <div className="aps-cta-wrap" data-aps ref={hold('cta')}>
                <button type="button" className="aps-cta" ref={cta} aria-label="Explore Stays" onClick={() => router.push('/explore')}>
                  <span className="aps-ring" aria-hidden>
                    <svg viewBox="0 0 132 132">
                      <defs>
                        <path id={`aps-lane-${lane}`} d="M 66,14 a 52,52 0 1,1 -0.1,0" fill="none" />
                      </defs>
                      <text>
                        <textPath href={`#aps-lane-${lane}`} startOffset="0" textLength="326.7" lengthAdjust="spacing">
                          EXPLORE · EXPLORE · EXPLORE ·
                        </textPath>
                      </text>
                    </svg>
                  </span>
                  <span className="aps-arrow" ref={arrow} aria-hidden>
                    <ArrowRight strokeWidth={1.5} />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="aps-outro" aria-hidden />
      </div>

      <div className="aps-grain-track" aria-hidden>
        <div className="aps-grain" ref={grain} />
      </div>
    </section>
  );
}

export default ArrivalPalaceScroll;

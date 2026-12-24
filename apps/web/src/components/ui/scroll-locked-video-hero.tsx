'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface MetroHeroProps {
  videoSrc?: string;
  title?: string;
  scrollHint?: string;
  tagline?: string;
  signature?: { name: string; url: string } | false;
  scrubDistance?: number;
  className?: string;
  style?: React.CSSProperties;
}

const DEFAULT_VIDEO =
  'https://cdn.21st.dev/assets/mirror/21/21a77eac28eacbb7e142016eefeaa0b4a766619e51113629a3bc6df6af066c0f.mp4';
const SANS =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

const COL_BG = '#05070d';
const COL_TEXT = '#f2f4f8';

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

export default function MetroHero({
  videoSrc = DEFAULT_VIDEO,
  title = 'THE CITY OPENS',
  scrollHint = 'SCROLL',
  tagline = 'Every door in the city is already open.',
  signature = false,
  scrubDistance = 2400,
  className,
  style,
}: MetroHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;
    const videoEl = video;
    const containerEl = container;

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let duration = 0;
    let rafId = 0;
    let targetProgress = 0;
    let currentProgress = 0;
    let isSeeking = false;
    let pendingTime: number | null = null;

    const onLoadedData = () => {
      duration = videoEl.duration || 0;
      setReady(true);
      if (reduceMotion) videoEl.currentTime = duration * 0.92;
    };
    videoEl.addEventListener('loadeddata', onLoadedData);

    const p = videoEl.play();
    if (p && typeof p.then === 'function') p.then(() => videoEl.pause()).catch(() => {});
    else videoEl.pause();

    const onSeeked = () => {
      isSeeking = false;
      if (pendingTime !== null) {
        const t = pendingTime;
        pendingTime = null;
        isSeeking = true;
        videoEl.currentTime = t;
      }
    };
    videoEl.addEventListener('seeked', onSeeked);

    function seekTo(t: number) {
      if (isSeeking) {
        pendingTime = t;
        return;
      }
      isSeeking = true;
      videoEl.currentTime = t;
    }

    function frame() {
      const rect = containerEl.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      targetProgress = clamp(-rect.top / scrollable, 0, 1);
      currentProgress += (targetProgress - currentProgress) * 0.085;

      if (duration > 0) seekTo(currentProgress * duration);
      if (videoRef.current) videoRef.current.style.transform = `scale(${1 + currentProgress * 0.06})`;
      if (titleRef.current) {
        const t = 1 - clamp(currentProgress / 0.35, 0, 1);
        titleRef.current.style.opacity = String(t);
        titleRef.current.style.transform = `translateY(${(1 - t) * -24}px) scale(${0.96 + t * 0.04})`;
        titleRef.current.style.filter = `blur(${(1 - t) * 10}px)`;
      }
      if (hintRef.current) hintRef.current.style.opacity = targetProgress > 0.02 ? '0' : '1';
      if (taglineRef.current) {
        const t = clamp((currentProgress - 0.78) / 0.22, 0, 1);
        taglineRef.current.style.opacity = String(t);
        taglineRef.current.style.transform = `translateY(${(1 - t) * 20}px) scale(${0.97 + t * 0.03})`;
        taglineRef.current.style.filter = `blur(${(1 - t) * 8}px)`;
      }
      if (progressBarRef.current) progressBarRef.current.style.transform = `scaleX(${currentProgress})`;

      rafId = requestAnimationFrame(frame);
    }

    if (!reduceMotion) rafId = requestAnimationFrame(frame);

    return () => {
      videoEl.removeEventListener('loadeddata', onLoadedData);
      videoEl.removeEventListener('seeked', onSeeked);
      cancelAnimationFrame(rafId);
    };
  }, [scrubDistance]);

  const scrollHeight = `calc(100dvh + ${scrubDistance}px)`;

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ position: 'relative', height: scrollHeight, width: '100%', background: COL_BG, ...style }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100dvh',
          width: '100%',
          overflow: 'hidden',
          background: COL_BG,
        }}
      >
        <video
          ref={videoRef}
          src={videoSrc}
          muted
          playsInline
          preload="auto"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: ready ? 1 : 0,
            transformOrigin: 'center center',
            willChange: 'transform',
            transition: 'opacity 0.6s ease',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(5,7,13,0.35), rgba(5,7,13,0) 30%, rgba(5,7,13,0.15) 70%, rgba(5,7,13,0.55))',
            pointerEvents: 'none',
          }}
        />

        <div
          ref={titleRef}
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 6%',
            textAlign: 'center',
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              fontFamily: SANS,
              fontWeight: 800,
              fontSize: 'clamp(30px, 7vw, 96px)',
              lineHeight: 1,
              letterSpacing: '-0.02em',
              color: COL_TEXT,
              textShadow: '0 4px 30px rgba(0,0,0,0.5)',
              display: 'inline-block',
              willChange: 'transform, filter, opacity',
            }}
          >
            {title}
          </span>
        </div>

        {tagline && (
          <div
            ref={taglineRef}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 8%',
              textAlign: 'center',
              opacity: 0,
              pointerEvents: 'none',
            }}
          >
            <span
              style={{
                fontFamily: SANS,
                fontWeight: 700,
                fontSize: 'clamp(20px, 3.4vw, 40px)',
                lineHeight: 1.2,
                letterSpacing: '-0.01em',
                color: COL_TEXT,
                textShadow: '0 4px 24px rgba(0,0,0,0.5)',
              }}
            >
              {tagline}
            </span>
          </div>
        )}

        <div
          ref={hintRef}
          style={{
            position: 'absolute',
            left: '50%',
            bottom: 'clamp(20px, 6vh, 48px)',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            color: 'rgba(240,244,248,0.75)',
            fontFamily: SANS,
            fontSize: 'clamp(10px, 1.4vw, 12px)',
            fontWeight: 600,
            letterSpacing: '0.3em',
            transition: 'opacity 0.4s ease',
            pointerEvents: 'none',
          }}
        >
          <span>{scrollHint}</span>
          <ChevronDown className="w-4 h-4 animate-bounce" aria-hidden />
        </div>

        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 2,
            background: 'rgba(255,255,255,0.12)',
          }}
        >
          <div
            ref={progressBarRef}
            style={{
              height: '100%',
              width: '100%',
              background: 'linear-gradient(90deg, rgba(255,255,255,0.5), rgba(255,255,255,0.95))',
              transform: 'scaleX(0)',
              transformOrigin: 'left center',
            }}
          />
        </div>

        {signature && (
          <span
            style={{
              position: 'absolute',
              right: 'clamp(12px, 2.5vw, 24px)',
              bottom: 'clamp(10px, 2vw, 18px)',
              fontFamily: SANS,
              fontWeight: 500,
              fontSize: 'clamp(11px, 1.4vw, 13px)',
              color: 'rgba(220,224,232,0.6)',
              zIndex: 2,
            }}
          >
            by{' '}
            <a
              href={signature.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'inherit', textDecoration: 'none' }}
            >
              {signature.name}
            </a>
          </span>
        )}
      </div>
    </div>
  );
}

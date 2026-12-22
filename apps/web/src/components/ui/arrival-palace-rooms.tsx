'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, type Variants } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './arrival-palace-rooms.css';
import { FACTS, HOUSE, ROOMS, STAY } from './arrival-palace-data';

const SOFT = [0.22, 1, 0.36, 1] as const;

const LEVEL: Variants = {
  exit: { opacity: 0, y: 18 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.9, ease: SOFT } },
};

const sequence = (calm: boolean, lag = 0) =>
  calm
    ? {}
    : {
        initial: 'exit',
        whileInView: 'enter',
        viewport: { once: true, margin: '0px 0px -12% 0px' },
        variants: {
          exit: {},
          enter: { transition: { staggerChildren: 0.14, delayChildren: lag } },
        },
      };

function Row({ title }: { title: { before: string; italic: string } }) {
  return (
    <>
      {title.before}
      <em className="aps-italic">{title.italic}</em>
    </>
  );
}

function RoomImage({ image, alt, calm }: { image: string; alt: string; calm: boolean }) {
  const windowPane = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: windowPane, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);
  return (
    <motion.div ref={windowPane} className="aps-room-image" variants={calm ? undefined : LEVEL}>
      <motion.img
        src={image}
        alt={alt}
        width={960}
        height={720}
        loading="lazy"
        decoding="async"
        draggable={false}
        style={calm ? undefined : { y }}
      />
    </motion.div>
  );
}

export function ArrivalPalaceRooms({ calm }: { calm: boolean }) {
  const level = calm ? undefined : LEVEL;

  return (
    <>
      <div className="aps-house">
        <motion.div {...sequence(calm)}>
          <motion.p className="aps-label" variants={level}>
            {HOUSE.kicker}
          </motion.p>
          <motion.h2 className="aps-house-title" variants={level}>
            <Row title={HOUSE.title} />
          </motion.h2>
          <motion.p className="aps-house-text" variants={level}>
            {HOUSE.text}
          </motion.p>
          <motion.dl className="aps-facts" variants={level}>
            {FACTS.map((f) => (
              <div key={f.title}>
                <dt className="aps-fact-title">
                  <f.Icon strokeWidth={1.25} aria-hidden />
                  {f.title}
                </dt>
                <dd className="aps-fact-value">{f.value}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </div>

      <div className="aps-rooms">
        <motion.div className="aps-rooms-head" {...sequence(calm)}>
          <div>
            <motion.p className="aps-label" variants={level}>
              {STAY.kicker}
            </motion.p>
            <motion.h3 className="aps-rooms-title" variants={level}>
              <Row title={STAY.title} />
            </motion.h3>
          </div>
          <motion.div variants={level}>
            <Link className="aps-full" href="/explore">
              {STAY.cta}
              <ArrowRight strokeWidth={1.5} aria-hidden />
            </Link>
          </motion.div>
        </motion.div>

        <ul className="aps-raster">
          {ROOMS.map((room, i) => (
            <motion.li key={room.title} className="aps-room" {...sequence(calm, i * 0.14)}>
              <RoomImage image={room.image} alt={room.alt} calm={calm} />
              <motion.p className="aps-room-art" variants={level}>
                <room.Icon strokeWidth={1.25} aria-hidden />
                {room.art}
              </motion.p>
              <motion.h4 className="aps-room-title" variants={level}>
                {room.title}
              </motion.h4>
              <motion.p className="aps-room-text" variants={level}>
                {room.text}
              </motion.p>
            </motion.li>
          ))}
        </ul>
      </div>
    </>
  );
}

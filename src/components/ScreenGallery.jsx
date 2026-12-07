'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { screens, screenSize } from '@/data/content';

/**
 * Horizontal strip of real player screenshots. It scrolls by itself (slowly, in a loop),
 * pauses on hover, touch, focus, while the lightbox is open or off screen, and has
 * arrows and a pause button. Each card opens a lightbox with arrows and Esc.
 */
export default function ScreenGallery() {
  const scroller = useRef(null);
  const dialogRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(true);
  const hold = useRef({ hover: false, touch: false, focus: false, visible: true });
  const count = screens.length;
  const current = screens[index];

  const go = useCallback((dir) => setIndex((i) => (i + dir + count) % count), [count]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(([e]) => { hold.current.visible = e.isIntersecting; }, { threshold: 0.05 });
    io.observe(el);
    let raf;
    let last = 0;
    let pos = el.scrollLeft;
    const tick = (t) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? Math.min(t - last, 64) : 0;
      last = t;
      const h = hold.current;
      if (reduce || !playing || open || h.hover || h.touch || h.focus || !h.visible) { pos = el.scrollLeft; return; }
      if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
      pos += (dt / 1000) * 38;
      const half = el.scrollWidth / 2;
      if (pos >= half) pos -= half;
      el.scrollLeft = pos;
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [playing, open]);

  const nudge = (dir) => scroller.current?.scrollBy({ left: dir * 420, behavior: 'smooth' });
  const setHold = (k, v) => () => { hold.current[k] = v; };

  const card = (s, i, dup) => (
    <li key={`${dup ? 'd' : 'r'}-${s.id}`} className="shots__item" aria-hidden={dup || undefined}>
      <button
        type="button"
        tabIndex={dup ? -1 : 0}
        onClick={() => { setIndex(i); setOpen(true); }}
        aria-label={dup ? undefined : `Preview screenshot: ${s.title}`}
      >
        <span className="shots__media">
          <Image src={s.image} alt={dup ? '' : `FlexStream IPTV player screenshot: ${s.title}`} width={screenSize(s.image)[0]} height={screenSize(s.image)[1]} sizes="320px" loading={i < 3 && !dup ? 'eager' : 'lazy'} unoptimized />
        </span>
        <span className="shots__tag">{s.tag}</span>
        <span className="shots__title">{s.title}</span>
      </button>
    </li>
  );

  return (
    <div className="shots">
      <div className="shots__bar">
        <p className="shots__hint">Real screenshots from a player app. Click one to enlarge it.</p>
        <div className="shots__ctrl">
          <button type="button" className="round-btn" onClick={() => nudge(-1)} aria-label="Scroll screenshots left"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
          <button type="button" className="round-btn" onClick={() => setPlaying((p) => !p)} aria-pressed={!playing} aria-label={playing ? 'Pause automatic scrolling' : 'Play automatic scrolling'}>
            {playing ? <span className="shots__pause" aria-hidden="true" /> : <Icon name="play" />}
          </button>
          <button type="button" className="round-btn" onClick={() => nudge(1)} aria-label="Scroll screenshots right"><Icon name="arrow" /></button>
        </div>
      </div>
      <ul
        className="shots__scroller"
        ref={scroller}
        onMouseEnter={setHold('hover', true)}
        onMouseLeave={setHold('hover', false)}
        onTouchStart={setHold('touch', true)}
        onTouchEnd={() => { setTimeout(() => { hold.current.touch = false; }, 2500); }}
        onFocus={setHold('focus', true)}
        onBlur={setHold('focus', false)}
      >
        {screens.map((s, i) => card(s, i, false))}
        {screens.map((s, i) => card(s, i, true))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current ? current.title : 'Screenshot preview'}
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === dialogRef.current) setOpen(false); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
      >
        {open && current && (
          <figure className="lightbox__inner">
            <Image src={current.image} alt={`FlexStream IPTV player screenshot: ${current.title}`} width={screenSize(current.image)[0]} height={screenSize(current.image)[1]} unoptimized />
            <figcaption><strong>{current.title}</strong>. {current.text} <span className="lightbox__count">{index + 1} / {count}</span></figcaption>
            <button type="button" className="lightbox__close" onClick={() => setOpen(false)} aria-label="Close preview"><Icon name="close" /></button>
            <button type="button" className="lightbox__arrow lightbox__arrow--prev" onClick={() => go(-1)} aria-label="Previous screenshot"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
            <button type="button" className="lightbox__arrow lightbox__arrow--next" onClick={() => go(1)} aria-label="Next screenshot"><Icon name="arrow" /></button>
          </figure>
        )}
      </dialog>
    </div>
  );
}

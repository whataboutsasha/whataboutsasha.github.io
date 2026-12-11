'use client'
import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import styled from "styled-components";
import { MOBILE } from "@/ui/primitives";
import { FloatingNav } from "@/ui/FloatingNav";
import { ScrollHint } from "@/ui/ScrollHint";
import { Hero } from "@/ui/slides/Hero";
import { Book } from "@/ui/slides/Book";
import { About } from "@/ui/slides/About";
import { Faq } from "@/ui/slides/Faq";
import { Contact } from "@/ui/slides/Contact";

const slides = [
  { id: 'home', label: 'Home' },
  { id: 'book', label: 'Book a Class' },
  { id: 'about', label: 'About' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

const Layout = styled.main`
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow-y: scroll;
  overflow-x: hidden;
  scroll-snap-type: y mandatory;
  scroll-behavior: smooth;
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }

  @media ${MOBILE} {
    flex-direction: row;
    overflow-x: scroll;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    /* Fingers only scroll up/down natively here; sideways swipes are handled in the code
       below, so a slightly slanted swipe on a long slide can't slip to the next slide */
    touch-action: pan-y pinch-zoom;

    /* While a finger drags the page sideways (and while it glides to the next slide) */
    &[data-swiping] {
      scroll-snap-type: none;
      scroll-behavior: auto;
    }
  }
`;

const DotsBar = styled.nav`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: fixed;
  right: 0;
  top: 0;
  width: 48px;
  height: 100%;
  z-index: 999;
  pointer-events: none;

  @media ${MOBILE} {
    flex-direction: row;
    align-items: center;
    right: auto;
    left: 0;
    top: auto;
    bottom: 0;
    width: 100%;
    height: 48px;
    background: var(--bg-glass);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    pointer-events: auto;
  }
`;

const DotsColumn = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  pointer-events: auto;

  @media ${MOBILE} {
    flex-direction: row;
    justify-content: center;
    gap: 12px;
  }
`;

// Slide dots are drawn like the full stop in "TREAT.": the outline below is that very
// glyph from the title font (Comic CAT): a slightly tall pebble with a flat-ish top-left
// stroke and small nicks at the bottom, instead of a perfect circle.
const DOT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 259 302"><path d="M127 302Q113 302 92 298Q70 293 37 269Q34 263 31 260Q21 250 21 249Q15 240 10 215L6 201Q0 174 0 159Q0 118 7 97Q11 85 37 43Q84 0 149 0Q160 0 175 4Q190 7 217 37Q253 90 259 159Q259 182 246 216Q234 251 215 263L211 271L203 279Q191 289 176 295L172 296Q148 302 127 302Z"/></svg>`;
const DOT_MASK = `url("data:image/svg+xml,${encodeURIComponent(DOT_SVG)}") center / contain no-repeat`;
// Each dot is drawn a little differently, as if by hand one by one: turned (some lie on
// their side, so they're a bit wider than tall), mirrored (negative x) or slightly squashed
// to come out rounder. Kept small on purpose.
const DOT_SHAPES = [
  { turn: -8, x: 1, y: 1 },       // upright pebble, like the full stop itself
  { turn: 84, x: -1, y: 0.93 },   // lying on its side, squashed a bit: only just wider than tall
  { turn: -3, x: 1.12, y: 0.98 }, // almost round
  { turn: 38, x: -1, y: 1 },      // leaning
  { turn: 97, x: 1.04, y: 0.98 }, // on its side the other way, slightly rounder
];

// The button is the click and focus area; the drawn dot is its ::before (a mask would
// otherwise also clip the keyboard focus ring).
const Dot = styled.button`
  all: unset;
  position: relative;
  width: 10px;
  height: 12px;
  cursor: pointer;
  transition: transform 0.2s;
  transform: ${(p) => (p.$active ? 'scale(1.4)' : 'scale(1)')};
  flex-shrink: 0;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    -webkit-mask: ${DOT_MASK};
    mask: ${DOT_MASK};
    transform: rotate(${(p) => p.$shape.turn}deg) scale(${(p) => p.$shape.x}, ${(p) => p.$shape.y});
    background-color: ${(p) => (p.$active ? 'var(--highlight-color)' : 'rgba(0,0,0,0.25)')};
    transition: background-color 0.3s;
  }

  &:hover {
    transform: scale(1.4);
  }

  /* Desktop, over the hero photo: white dots, so they show on the grass and the mat
     (on phones the dots sit in their own bar, so they keep their colours) */
  @media not all and ${MOBILE} {
    ${(p) => p.$onPhoto && `&::before { background-color: ${p.$active ? '#ffffff' : 'rgba(255, 255, 255, 0.55)'}; }`}
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
    border-radius: 50%;
  }
`;

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [showScrollHint, setShowScrollHint] = useState(false); // mobile only
  const layoutRef = useRef(null);
  const heroSlotRef = useRef(null);

  useEffect(() => {
    const layout = layoutRef.current;
    if (!layout) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      // The active slide is the last one whose start has passed the middle of the screen.
      // Works for both the vertical (desktop) and horizontal (mobile) layout.
      const midX = window.innerWidth / 2;
      const midY = window.innerHeight / 2;
      let index = 0;
      slides.forEach((s, i) => {
        const r = document.getElementById(s.id)?.getBoundingClientRect();
        if (r && r.top <= midY && r.left <= midX) index = i;
      });
      setActiveIndex(index);
      // The button bar leaves the hero as soon as the page starts moving away from it.
      setAtStart(Math.max(layout.scrollTop, layout.scrollLeft) < 40);

      // Mobile: show a down arrow on slides with more content below, until the visitor has
      // scrolled three quarters of the way down the slide.
      const el = document.getElementById(slides[index].id);
      const scrollable = el.scrollHeight - el.clientHeight;
      const hasMore = scrollable > 24;
      setShowScrollHint(window.matchMedia(MOBILE).matches && hasMore && el.scrollTop < scrollable * 0.75);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };

    // Phones: sideways swipes move the page from slide to slide. The page itself doesn't pan
    // sideways under the finger (touch-action above): a swipe that starts more up/down than
    // sideways only scrolls the slide, so the FAQ or the booking cards can be scrolled without
    // slipping over to the next slide. A swipe that starts sideways drags the page and, on
    // release, glides to the next or previous slide (or back, if it was a short drag).
    let touch = null;
    let settleTimer = 0;
    const settle = () => { // snapping comes back once the glide has finished
      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => { delete layout.dataset.swiping; }, 150);
    };
    const onTouchStart = (e) => {
      touch = null;
      if (e.touches.length !== 1 || !window.matchMedia(MOBILE).matches) return;
      const t = e.touches[0];
      touch = { x: t.clientX, y: t.clientY, left: layout.scrollLeft, mode: null, lastX: t.clientX, lastT: e.timeStamp, v: 0 };
    };
    const onTouchMove = (e) => {
      if (!touch) return;
      const t = e.touches[0];
      const dx = t.clientX - touch.x;
      const dy = t.clientY - touch.y;
      if (!touch.mode) {
        if (Math.hypot(dx, dy) < 6) return; // wait for the direction to show
        touch.mode = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
        if (touch.mode === 'x') {
          clearTimeout(settleTimer);
          layout.dataset.swiping = '';
          touch.left = layout.scrollLeft; // a glide may still have been running
          touch.x = t.clientX;
        }
      }
      if (touch.mode !== 'x') return;
      if (e.cancelable) e.preventDefault(); // the slide doesn't scroll up/down during it
      layout.scrollLeft = touch.left - (t.clientX - touch.x);
      const dt = e.timeStamp - touch.lastT;
      if (dt > 0) touch.v = 0.8 * ((t.clientX - touch.lastX) / dt) + 0.2 * touch.v;
      touch.lastX = t.clientX;
      touch.lastT = e.timeStamp;
    };
    const onTouchEnd = () => {
      const t = touch;
      touch = null;
      if (!t || t.mode !== 'x') return;
      const width = layout.clientWidth;
      const from = Math.round(t.left / width);
      const moved = (layout.scrollLeft - t.left) / width; // in slides, + = towards the next
      let to = from;
      if (moved > 0.25 || (moved > 0.04 && t.v < -0.3)) to = from + 1;
      else if (moved < -0.25 || (moved < -0.04 && t.v > 0.3)) to = from - 1;
      to = Math.max(0, Math.min(slides.length - 1, to));
      layout.scrollTo({ left: to * width, behavior: 'smooth' });
      settle();
    };
    // Each scroll event during the glide pushes the snapping back a little further
    const onScroll = () => { if (!touch && layout.dataset.swiping !== undefined) settle(); };

    update();
    // capture: also catches each slide's own vertical scrolling
    layout.addEventListener('scroll', schedule, { passive: true, capture: true });
    layout.addEventListener('touchstart', onTouchStart, { passive: true });
    layout.addEventListener('touchmove', onTouchMove, { passive: false });
    layout.addEventListener('scroll', onScroll, { passive: true });
    layout.addEventListener('touchend', onTouchEnd, { passive: true });
    layout.addEventListener('touchcancel', onTouchEnd, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      layout.removeEventListener('scroll', schedule, { capture: true });
      clearTimeout(settleTimer);
      layout.removeEventListener('scroll', onScroll);
      layout.removeEventListener('touchstart', onTouchStart);
      layout.removeEventListener('touchmove', onTouchMove);
      layout.removeEventListener('touchend', onTouchEnd);
      layout.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const scrollToSlide = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'start' });
  }, []);

  // The slides never change with the page state: built once, so scrolling (which updates the
  // active dot and the button bar) doesn't re-render all their content mid-animation.
  const slideViews = useMemo(() => (
    <>
      <Hero slotRef={heroSlotRef} />
      <Book />
      <About />
      <Faq />
      <Contact />
    </>
  ), []);

  return (
    <>
      <Layout ref={layoutRef}>{slideViews}</Layout>

      <FloatingNav onHero={atStart} slotRef={heroSlotRef} onNavigate={scrollToSlide} />
      <ScrollHint show={showScrollHint} />

      <DotsBar aria-label="Slides">
        <DotsColumn>
          {slides.map((slide, i) => (
            <Dot
              key={slide.id}
              $active={activeIndex === i}
              $shape={DOT_SHAPES[i % DOT_SHAPES.length]}
              $onPhoto={activeIndex === 0}
              aria-label={slide.label}
              aria-current={activeIndex === i ? 'true' : undefined}
              onClick={() => scrollToSlide(slide.id)}
            />
          ))}
        </DotsColumn>
      </DotsBar>
    </>
  );
}

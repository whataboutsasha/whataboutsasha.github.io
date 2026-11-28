'use client'
import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { hero } from "@/content/site";

// One fixed button bar: big inside the hero's button slot, small in the top-right corner.
//
// The bar is always laid out at the hero size; in the corner it is scaled down. The flight
// between the two spots is a CSS transition of transform only, which the browser runs on the
// GPU at the screen's full frame rate, even when the page is busy or the iPhone limits
// JavaScript animations (Low Power Mode). The text stays real text: at rest it is drawn
// sharp at its final size.

const CORNER_FONT_REM = 0.8; // = --fs-small

// The spring the bar used to fly with (almost no overshoot), sampled into a CSS easing
const FLIGHT = '0.55s linear(0, 0.081, 0.242, 0.413, 0.564, 0.686, 0.778, 0.847, 0.895, 0.93, 0.953, 0.969, 0.98, 0.987, 0.992, 0.995, 0.997, 0.998, 0.999, 0.999, 1)';
// Older browsers without linear(): a close curve
const FLIGHT_FALLBACK = '0.55s cubic-bezier(0.25, 0.9, 0.3, 1)';

const remPx = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;

const Bar = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
  display: flex;
  gap: 0.5em;
  font-size: var(--fs-large); /* the hero size; the corner size is reached by scaling */
  transform-origin: 0 0;
  /* layout containment keeps the bar's own changes local.
     No paint containment: it would clip the buttons' shadow into a grey box. */
  contain: layout style;
  opacity: 0;
  transition: opacity 0.6s 0.35s;

  /* Switched on after the first placement, so the bar doesn't fly in on page load */
  &[data-flying] {
    transition: opacity 0.6s 0.35s, transform ${FLIGHT_FALLBACK};
    transition: opacity 0.6s 0.35s, transform ${FLIGHT};
  }
`;

const springy = 'cubic-bezier(0.34, 1.56, 0.64, 1)';

// Each button is shaped like a small mat (--shape-mat-a / -b). They rest at a small tilt in
// opposite directions, like mats rolled out by hand, and straighten up with a little bounce on
// hover.
const NavButton = styled.a`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--shape-mat-${(p) => p.$shape});
  font-weight: 700;
  font-size: 1em;
  padding: 0.95em 1.9em;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  background: ${(p) => (p.$variant === 'soft' ? 'var(--accent-soft-solid)' : 'var(--accent)')};
  color: ${(p) => (p.$variant === 'soft' ? 'var(--accent)' : 'var(--accent-ink)')};
  transform: rotate(${(p) => p.$tilt}deg);
  transition: transform 0.35s ${springy};

  /* The soft shadow (only in the corner) fades in and out with opacity, which also runs
     on the GPU, instead of animating the shadow itself */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    box-shadow: 0 4px 18px rgba(17, 17, 17, 0.08);
    opacity: ${(p) => (p.$onHero ? 0 : 1)};
    transition: opacity 0.4s;
    pointer-events: none;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover { transform: rotate(0deg) translateY(-2px); }
  }
`;

export const FloatingNav = ({ onHero, slotRef, onNavigate }) => {
  const barRef = useRef(null);
  const placed = useRef(false);
  const [spots, setSpots] = useState(null);

  // Where the bar rests in each state, and at which scale.
  useEffect(() => {
    const measure = () => {
      const bar = barRef.current;
      const slot = slotRef.current;
      if (!bar || !slot) return;
      const heroEl = slot.closest('section');
      const s = slot.getBoundingClientRect();
      const h = heroEl.getBoundingClientRect();
      const margin = window.innerWidth <= 800 ? 16 : 24;
      // offsetWidth / font size are layout values: the transform doesn't change them
      const scale = (CORNER_FONT_REM * remPx()) / parseFloat(getComputedStyle(bar).fontSize);
      setSpots({
        // hero position = slot position when the page is scrolled to the start
        hero: { x: Math.round(s.left - h.left), y: Math.round(s.top - h.top), scale: 1 },
        corner: { x: Math.round(window.innerWidth - bar.offsetWidth * scale - margin), y: margin, scale },
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(slotRef.current);
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [slotRef]);

  useEffect(() => {
    if (!spots) return;
    const bar = barRef.current;
    const t = onHero ? spots.hero : spots.corner;
    bar.style.transform = `translate3d(${t.x}px, ${t.y}px, 0) scale(${t.scale})`;

    // First placement: jump straight into position and fade in; from then on, fly.
    if (!placed.current) {
      placed.current = true;
      bar.style.opacity = '1';
      requestAnimationFrame(() => requestAnimationFrame(() => bar.setAttribute('data-flying', '')));
    }
  }, [spots, onHero]);

  const go = (id) => (e) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <Bar ref={barRef} aria-label="Quick links">
      <NavButton href="#book" onClick={go('book')} $onHero={onHero} $shape="a" $tilt={-1.5}>{hero.bookLabel}</NavButton>
      <NavButton href="#about" onClick={go('about')} $onHero={onHero} $variant="soft" $shape="b" $tilt={2}>{hero.aboutLabel}</NavButton>
    </Bar>
  );
};

'use client'
import styled, { css } from "styled-components";
import { useEffect, useRef } from "react";
import { HandText } from "./HandText";

export const MOBILE = '(max-width: 800px)';

// One full-screen slide. Desktop: slides stack vertically. Mobile: slides sit side by side.
// On both, a slide is exactly one screen tall and scrolls on its own when its content is
// taller (the booking cards, an open FAQ answer). Snapping then only happens between slides:
// with taller slides in the snapping container itself, Safari jumped over the rest of a
// slide (e.g. the "Choose" buttons) straight to the next one.
export const SlideFrame = styled.section`
  width: 100vw;
  height: 100vh;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-y: auto;
  overflow-x: hidden;
  scroll-snap-align: start;
  padding: 5rem var(--dots-space) 3rem 2rem;
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }

  @media ${MOBILE} {
    align-items: flex-start;
    padding: 5rem 1rem 6rem 1rem;
  }
`;

export const SlideInner = styled.div`
  width: 100%;
  max-width: min(88vw, 1200px);
  /* Centred in the slide while it fits; when it is taller, it starts at the top (and the
     slide scrolls) instead of being cut off at the top */
  margin: auto;

  @media ${MOBILE} {
    max-width: none;
    margin: 0;
  }
`;

// Slide title: the title font with its slightly hand-drawn letters (see HandText)
const HeadingText = ({ children, wobble, ...rest }) => (
  <h2 {...rest}><HandText upper wobble={wobble}>{children}</HandText></h2>
);

export const SectionHeading = styled(HeadingText)`
  font-family: var(--font-title);
  font-weight: 400; /* the title font has one weight; never let the browser fake bold */
  font-size: var(--fs-heading);
  line-height: 0.95;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  margin-bottom: clamp(1.25rem, 3vw, 2.5rem);
`;

export const BodyText = styled.p`
  font-size: var(--fs-body);
  line-height: 1.6;
`;

const buttonBase = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5em;
  border-radius: var(--shape-pill);
  font-family: inherit;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  border: none;
  transition: transform 0.2s, background-color 0.2s;
`;

export const Button = styled.a`
  ${buttonBase};
  padding: 0.85em 1.6em;
  font-size: var(--fs-body);
  background: ${(p) => (p.$variant === 'soft' ? 'var(--card-bg)' : 'var(--accent)')};
  color: ${(p) => (p.$variant === 'soft' ? 'var(--accent)' : 'var(--accent-ink)')};

  &:hover {
    transform: scale(1.04);
  }

  &[aria-disabled='true'] {
    opacity: 0.45;
    cursor: not-allowed;
    transform: none;
  }
`;

// Opens an external page in a new tab. Without an href (link not set yet) it renders disabled.
export const ExternalButton = ({ href, children, ...rest }) =>
  href ? (
    <Button href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </Button>
  ) : (
    <Button as="span" aria-disabled="true" title="Link coming soon" {...rest}>
      {children}
    </Button>
  );

// Fades content up the first time it scrolls into view. A CSS transition of opacity and
// transform only, so the browser runs it on the GPU, smooth even while a slide is swiping in.
const RevealBox = styled.div`
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s, transform 0.6s;
  transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: ${(p) => p.$delay}s;

  &[data-shown] {
    opacity: 1;
    transform: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transform: none;
  }
`;

export const Reveal = ({ children, delay = 0, ...rest }) => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.setAttribute('data-shown', '');
        io.disconnect();
      }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <RevealBox ref={ref} $delay={delay} {...rest}>{children}</RevealBox>;
};

export const Placeholder = styled.div`
  width: 100%;
  aspect-ratio: ${(p) => p.$ratio || '4 / 3'};
  background: var(--highlight-color);
  border-radius: var(--shape-photo);
`;

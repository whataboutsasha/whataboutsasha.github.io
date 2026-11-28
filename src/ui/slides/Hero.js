'use client'
import styled, { keyframes } from "styled-components";
import { hero } from "@/content/site";
import { HandText } from "../HandText";
import { SlideFrame, SlideInner, MOBILE } from "../primitives";

// The photo is a real <img> on its own layer (not a CSS background): Safari then keeps it
// ready while the slides scroll, instead of repainting it, which made it blink on the first
// swipe. No darkening on top: the photo keeps its full colour, and white text reads on it.
const HeroFrame = styled(SlideFrame)`
  position: relative;
  isolation: isolate;
  color: #ffffff;

  @media ${MOBILE} {
    align-items: center;
  }
`;

const Photo = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: ${hero.backgroundPosition};
  transform: translateZ(0); /* own layer */
  pointer-events: none;
  user-select: none;
`;

// Above the photo
const Content = styled(SlideInner)`
  position: relative;
  z-index: 1;
`;

const Title = styled.h1`
  display: flex;
  flex-direction: column;
  gap: 0.4em;
`;

// The title rises in on load. A CSS animation (not JavaScript): it starts with the very first
// paint and runs on the GPU, so it is smooth while the page is still loading.
const rise = (from) => keyframes`
  from { opacity: 0; transform: translateY(${from}px); }
  to { opacity: 1; transform: none; }
`;
const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';

const Brand = styled.span`
  display: block;
  animation: ${rise(40)} 0.8s ${ease} both;
  font-family: var(--font-title);
  font-weight: 400; /* the title font has one weight; never let the browser fake bold */
  font-size: clamp(5rem, 21vw, 19rem);
  line-height: 0.82;
  letter-spacing: -0.01em;
  text-transform: uppercase;

  @media ${MOBILE} {
    font-size: 28vw;
  }
`;

const Tagline = styled.span`
  display: block;
  animation: ${rise(20)} 0.8s ${ease} 0.15s both;
  /* Part of the branding with "TREAT.": same title font. Like the wordmark, it has its own
     size, outside the type scale. */
  font-family: var(--font-title);
  font-weight: 400;
  /* Comic CAT has one weight: a thin same-colour outline thickens it a little */
  -webkit-text-stroke: 0.03em currentColor;
  font-size: clamp(1.4rem, 3vw, 2.75rem);
  line-height: 1.2;
`;

// Empty space where the floating button bar sits (big) while the hero is on screen.
// The bar itself lives in FloatingNav and is positioned over this slot.
const ButtonsSlot = styled.div`
  margin-top: clamp(2rem, 5vw, 3.5rem);
  /* Hero button height: their text size (see FloatingNav) times ~3.25 */
  height: calc(var(--fs-large) * 3.3);
`;

export const Hero = ({ slotRef }) => (
  <HeroFrame id="home">
    {/* Each screen loads one copy: phones the small one, sharp (Retina) screens the large one */}
    <picture>
      <source media={MOBILE} srcSet={hero.backgroundSmall} />
      <Photo
        src={hero.background}
        srcSet={`${hero.background} 1x, ${hero.backgroundLarge} 2x`}
        alt=""
        aria-hidden="true"
        draggable="false"
      />
    </picture>
    <Content>
      <Title>
        <Brand>
          <HandText upper wobble={0.6}>{hero.brand}</HandText>
        </Brand>
        <Tagline>
          <HandText wobble={0.6}>{hero.tagline}</HandText>
        </Tagline>
      </Title>
      <ButtonsSlot ref={slotRef} aria-hidden="true" />
    </Content>
  </HeroFrame>
);

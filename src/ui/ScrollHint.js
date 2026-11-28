'use client'
import styled, { keyframes } from "styled-components";
import { motion, AnimatePresence } from "framer-motion";

// Mobile-only bouncing down arrow in the dots bar, shown on slides that have more content
// below. The page decides when to show it (see page.js).

// Drawn like the slide dots: built from the title font's own strokes (Comic CAT): its "|"
// as the stem and its "^" turned upside down as the head.
const ARROW = 'M407 1350 335 1335Q327 1291 327 1084Q320 1039 320 851V782Q320 561 299 341V322Q299 160 315 20Q370 0 445 0Q488 0 515 17Q535 54 535 797Q528 936 523 941Q531 1019 531 1149Q531 1302 523 1332Q487 1343 455 1343Q439 1343 407 1350ZM834 630Q830 657 813 690Q802 711 794 732Q759 827 645 1048Q632 1090 559 1232Q486 1374 474 1383Q444 1390 409 1390Q366 1390 352 1372Q338 1354 303 1287Q209 1112 189 1048Q81 837 40 732Q32 711 21 689Q4 657 0 630Q29 605 59 599Q80 592 104 578L162 570Q179 593 212 666Q234 712 248 740Q258 758 266 774Q270 782 276 793Q282 804 307 856L330 904Q347 940 352 954Q357 967 360 972L367 991L417 1097L459 1008Q465 996 468 991L496 923L548 810Q552 802 558 792Q564 782 569 774Q578 753 603 707L651 605Q661 584 672 570L731 578Q754 592 776 599Q805 605 834 630Z';

// A CSS animation (not JavaScript), so the bounce runs on the GPU and stays smooth.
// The arrow stays slightly tilted the whole time, like a hand-drawn mark.
const bounce = keyframes`
  0%, 100% { transform: translateY(-2px) rotate(-4deg); }
  50% { transform: translateY(2px) rotate(-4deg); }
`;

const Bubble = styled(motion.div)`
  /* Sits inside the mobile dots strip (48px tall), to the right of the dots,
     vertically centred on the dots row */
  position: fixed;
  right: 22px;
  bottom: 10px;
  height: 28px;
  z-index: 1001;
  display: grid;
  place-items: center;
  pointer-events: none;
`;

const Arrow = styled.svg`
  display: block;
  height: 26px;
  width: auto;
  /* Same colour as the selected dot (--highlight-color: the accent at 29.5%). The see-through
     part is set on the whole arrow, so the stroke that fattens it doesn't double up over the
     fill. */
  color: var(--accent);
  opacity: 0.295;
  animation: ${bounce} 1.1s ease-in-out infinite;
`;

export const ScrollHint = ({ show }) => (
  <AnimatePresence>
    {show && (
      <Bubble
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
        transition={{ duration: 0.3, delay: 0.4 }}
      >
        {/* The stroke makes the font's strokes a little fatter; the view box leaves room for it */}
        <Arrow viewBox="-40 -40 914 1470">
          <path d={ARROW} fill="currentColor" stroke="currentColor" strokeWidth="80" strokeLinejoin="round" />
        </Arrow>
      </Bubble>
    )}
  </AnimatePresence>
);

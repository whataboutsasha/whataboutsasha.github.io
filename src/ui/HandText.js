import { comicKern } from "./comicKern";

// "Humanizer" for the title font: every letter gets a tiny tilt, lift and size change, like
// letters drawn by hand one by one. Kept barely visible on purpose. Change these to tune it:
const MAX_TILT = 1.6;    // degrees
const MAX_LIFT = 0.025;  // em, up or down
const MAX_SHIFT = 0.012; // em, left or right
const MAX_SIZE = 0.025;  // 0.025 = up to 2.5% bigger or smaller

// The offsets come from a seeded random sequence, so the same text always looks the same
// (on the server, in every browser, on every visit).
const seededRandom = (text) => {
  let seed = 2166136261;
  for (let i = 0; i < text.length; i++) seed = Math.imul(seed ^ text.charCodeAt(i), 16777619);
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return (((t ^ (t >>> 14)) >>> 0) / 4294967296) * 2 - 1; // -1 … 1
  };
};

const round = (n) => Math.round(n * 1000) / 1000;

const letterStyle = (random, kern, wobble) => ({
  display: 'inline-block',
  transform:
    `translate(${round(random() * MAX_SHIFT * wobble)}em, ${round(random() * MAX_LIFT * wobble)}em) ` +
    `rotate(${round(random() * MAX_TILT * wobble)}deg) scale(${round(1 + random() * MAX_SIZE * wobble)})`,
  // Letters in separate boxes lose the font's kerning, so it is added back here
  marginRight: kern ? `${kern}em` : undefined,
});

const srOnly = {
  position: 'absolute', width: 1, height: 1, padding: 0, margin: -1,
  overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0,
};

// Use inside an element set in the title font. `upper` must match the element's
// text-transform, so the right kerning pairs are used. `wobble` scales the effect:
// 1 = full (the Book and About titles), 0.6 = calmer (everything else).
export const HandText = ({ children, upper = false, wobble = 1 }) => {
  const text = String(children);
  const shown = upper ? text.toUpperCase() : text;
  const random = seededRandom(text);
  const words = shown.split(' ');

  return (
    // position: relative keeps the hidden copy inside the title. Without it, the copy is placed
    // relative to the whole page, which on phones (slides side by side) made the page wider.
    // Not selectable: a selection highlight around tilted letters looks like stairs.
    <span style={{ position: 'relative', userSelect: 'none', WebkitUserSelect: 'none' }}>
      {/* Screen readers and search engines read the plain text, not the single letters */}
      <span style={srOnly}>{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <span key={w}>
            {w > 0 && ' '}
            {/* Each word stays on one line; lines only break at spaces */}
            <span style={{ whiteSpace: 'nowrap' }}>
              {[...word].map((ch, i) => (
                <span key={i} style={letterStyle(random, comicKern[ch + (word[i + 1] || '')], wobble)}>{ch}</span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
};

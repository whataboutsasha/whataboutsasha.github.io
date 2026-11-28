'use client'
import styled from "styled-components";
import { book, links, policies } from "@/content/site";
import { SlideFrame, SlideInner, SectionHeading, BodyText, ExternalButton, Reveal, Placeholder, MOBILE } from "../primitives";

const Header = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: clamp(1.5rem, 3vw, 2.5rem);

  ${SectionHeading} {
    margin-bottom: 0;
    white-space: nowrap;
  }

  @media ${MOBILE} {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
`;

const Intro = styled(BodyText)`
  max-width: 28rem;
  color: var(--ink-soft);
`;

const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1rem, 2vw, 1.75rem);

  @media (max-width: 1000px) and (min-width: 801px) {
    gap: 0.85rem;
  }

  @media ${MOBILE} {
    grid-template-columns: 1fr;
  }
`;

// Card photo: 16:9, cropped to fill if the file has a different shape.
const CardImage = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  background: var(--highlight-color);
`;

// Rounded frame that clips the photo, so it can zoom on hover without growing.
// isolation makes Safari keep the rounded clip while the photo is transformed.
// Rounded frame that clips the photo.
const Media = styled.div`
  border-radius: var(--shape-photo);
  overflow: hidden;

  > * { border-radius: 0; }
`;

// Desktop hover, flat and a bit cartoonish: the card hops up and turns slightly (like a
// playing card being picked up), and its photo turns a little the other way, a beat later.
// Cards alternate direction ($dir = 1 or -1) so the row reads like a loose hand of cards.
// Plain CSS transitions on transform only: smooth on the GPU, and they always continue from
// wherever the card is, so nothing can jump when the mouse goes in and out quickly.
const springy = 'cubic-bezier(0.34, 1.56, 0.64, 1)'; // small overshoot

// "Choose": on desktop it rests soft (lilac) and turns bright when its card is hovered, so the
// option under the mouse stands out. Touch screens have no hover, so there it is always bright.
const Choose = styled(ExternalButton)`
  transition: transform 0.2s, background-color 0.25s, color 0.25s;

  @media (hover: hover) and (pointer: fine) {
    background: var(--accent-soft-solid);
    color: var(--accent);
  }

  /* Until the booking links are added the button can't be clicked, but it keeps its full
     colours so the design can be judged (it still shows "Link coming soon" on hover). */
  &[aria-disabled='true'] { opacity: 1; }
`;
const Card = styled.article`
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 1rem 1rem 1.25rem;
  border-radius: var(--shape-card-${(p) => p.$shape});
  background: var(--card-bg);

  transition: transform 0.35s ${springy};

  ${Media} {
    transition: transform 0.4s ${springy} 0.04s;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover ${Choose} {
      background: var(--accent);
      color: var(--accent-ink);
    }
  }

  @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
    &:hover {
      transform: translateY(-6px) rotate(${(p) => p.$dir * 1.2}deg);
    }
    &:hover ${Media} {
      transform: rotate(${(p) => p.$dir * -2}deg);
    }
  }
`;

const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 0.85rem;
  padding: 1.1rem 0.4rem 0;
`;

const CardTitle = styled.h3`
  font-weight: 700;
  font-size: var(--fs-large);
  line-height: 1.25;
`;

const CardText = styled.p`
  font-size: var(--fs-body);
  line-height: 1.6;
  color: var(--ink-soft);
`;

const Facts = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    font-size: var(--fs-small);
    font-weight: 700;
    padding: 0.35em 0.85em;
    border-radius: var(--shape-pill);
    background: var(--accent-soft-solid);
    color: var(--accent);
  }
`;

const Schedule = styled.ul`
  margin: 0;
  padding: 0.75rem 0 0;
  list-style: none;
  border-top: 1px solid var(--line);
  font-size: var(--fs-body);
  line-height: 1.6;
`;

// "Use FIRSTFREE to get a free class": the code looks like a little coupon. One tap or click
// selects the whole code, so it is easy to copy for the booking checkout.
const Promo = styled.p`
  font-size: var(--fs-body);
  line-height: 1.6;
`;

const Code = styled.span`
  display: inline-block;
  margin: 0 0.15em;
  padding: 0 0.45em;
  border: 1.5px dashed var(--accent);
  border-radius: 0.4em;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--accent);
  user-select: all;
  -webkit-user-select: all;
`;

// Puts the code inside the sentence in its coupon style
const withCode = (text, code) => {
  const at = code ? text.indexOf(code) : -1;
  if (at < 0) return text;
  return <>{text.slice(0, at)}<Code>{code}</Code>{text.slice(at + code.length)}</>;
};

const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: auto;
  padding-top: 0.5rem;
`;

const Price = styled.span`
  font-weight: 700;
  font-size: var(--fs-large);
`;

const Note = styled.p`
  margin-top: 1.25rem;
  font-size: var(--fs-small);
  color: var(--ink-soft);

  a {
    font-weight: 700;
    color: var(--accent);
  }
`;

export const Book = () => (
  <SlideFrame id="book">
    <SlideInner>
      <Reveal>
        <Header>
          <SectionHeading>{book.heading}</SectionHeading>
          <Intro>{book.intro}</Intro>
        </Header>
      </Reveal>
      <Cards>
        {book.cards.map((card, i) => (
          <Reveal key={card.id} delay={0.08 * i} style={{ height: '100%' }}>
            <Card $dir={i % 2 === 0 ? -1 : 1} $shape={['a', 'b', 'c'][i % 3]}>
              <Media>
                {card.image
                  ? <CardImage src={card.image} alt={card.imageAlt || ''} loading="lazy" decoding="async" />
                  : <Placeholder $ratio="16 / 9" />}
              </Media>
              <CardBody>
                <CardTitle>{card.title}</CardTitle>
                <CardText>{card.description}</CardText>
                <Facts>{card.facts.map((f) => <li key={f}>{f}</li>)}</Facts>
                <Schedule>{card.schedule.map((s) => <li key={s}>{s}</li>)}</Schedule>
                {card.promo && <Promo>{withCode(card.promo, card.promoCode)}</Promo>}
                <Footer>
                  <Price>{card.price}</Price>
                  <Choose href={links[card.link]}>Choose</Choose>
                </Footer>
              </CardBody>
            </Card>
          </Reveal>
        ))}
      </Cards>
      <Note>{book.timezoneNote} <a href="/policies">{policies.heading}</a></Note>
    </SlideInner>
  </SlideFrame>
);

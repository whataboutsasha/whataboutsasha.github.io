'use client'
import styled from "styled-components";
import { about } from "@/content/site";
import { SlideFrame, SlideInner, SectionHeading, BodyText, Reveal, Placeholder, MOBILE } from "../primitives";

const Grid = styled.div`
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: center;

  /* Tablet and mobile: one column, picture first (smaller), then the text */
  @media (max-width: 1100px) {
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 1.75rem;
  }
`;

const Picture = styled(Reveal)`
  width: 100%;

  @media (max-width: 1100px) {
    max-width: 420px;
    > * { aspect-ratio: 4 / 3; }
  }

  @media ${MOBILE} {
    max-width: none;
  }
`;

const Photo = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: var(--shape-photo-lg);
  background: var(--highlight-color);

  @media (max-width: 1100px) {
    aspect-ratio: 4 / 3;
  }
`;

const Text = styled(Reveal)`
  width: 100%;

  @media (max-width: 1100px) {
    max-width: 680px;
  }
`;

// This slide uses only two sizes (heading and body), one colour (black ink) and plain
// regular text under the heading.
const Lead = styled.p`
  font-size: var(--fs-body);
  line-height: 1.6;
  margin-bottom: 1rem;
`;

const Paragraphs = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

// Same as a regular paragraph, with the same spacing above it.
const Signoff = styled(BodyText)`
  margin-top: 1rem;
`;

export const About = () => (
  <SlideFrame id="about">
    <SlideInner>
      <Grid>
        <Picture>
          {about.image
            ? <Photo src={about.image} alt={about.imageAlt || ''} style={{ objectPosition: about.imagePosition }} loading="lazy" decoding="async" />
            : <Placeholder $ratio="4 / 5" />}
        </Picture>
        <Text delay={0.1}>
          <SectionHeading>{about.heading}</SectionHeading>
          <Lead>{about.lead}</Lead>
          <Paragraphs>
            {about.paragraphs.map((p) => <BodyText key={p.slice(0, 24)}>{p}</BodyText>)}
          </Paragraphs>
          <Signoff>{about.signoff}</Signoff>
        </Text>
      </Grid>
    </SlideInner>
  </SlideFrame>
);

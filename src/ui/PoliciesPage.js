'use client'
import styled from "styled-components";
import { policies } from "@/content/site";
import { HandText } from "./HandText";
import { MOBILE } from "./primitives";

// A plain reading page with the same look as the slides: the title font for the heading,
// numbered sections and short rules with a bold label.

// The site keeps the page itself from scrolling (the slides scroll inside their own box),
// so this page also scrolls inside its own full-screen box.
const Scroller = styled.div`
  height: 100%;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
`;

const Page = styled.main`
  max-width: 46rem;
  margin: 0 auto;
  padding: clamp(1.5rem, 4vw, 3rem) 2rem clamp(4rem, 8vw, 6rem);

  @media ${MOBILE} {
    padding-left: 1rem;
    padding-right: 1rem;
  }
`;

// Small mat-shaped button back to the home page, like the corner buttons there
const Back = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5em;
  font-weight: 700;
  font-size: var(--fs-small);
  padding: 0.95em 1.6em;
  border-radius: var(--shape-mat-b);
  background: var(--accent-soft-solid);
  color: var(--accent);
  text-decoration: none;
  transform: rotate(-1.5deg);
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);

  @media (hover: hover) and (pointer: fine) {
    &:hover { transform: rotate(0deg) translateY(-2px); }
  }
`;

const Title = styled.h1`
  font-family: var(--font-title);
  font-weight: 400;
  font-size: var(--fs-heading);
  line-height: 0.95;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  margin: clamp(2rem, 5vw, 3.5rem) 0 1.25rem;
`;

const Intro = styled.p`
  font-size: var(--fs-large);
  line-height: 1.4;
`;

const Updated = styled.p`
  margin-top: 0.75rem;
  font-size: var(--fs-small);
  color: var(--ink-soft);
`;

const Sections = styled.ol`
  margin: clamp(2rem, 5vw, 3rem) 0 0;
  padding: 0;
  list-style: none;
  counter-reset: section;
  border-top: 2px solid var(--ink);
`;

const Section = styled.li`
  counter-increment: section;
  padding: clamp(1.25rem, 2.5vw, 1.75rem) 0;
  border-bottom: 2px solid var(--ink);
`;

const SectionTitle = styled.h2`
  font-weight: 700;
  font-size: var(--fs-large);
  line-height: 1.25;
  margin-bottom: 0.85rem;

  &::before {
    content: counter(section) ". ";
    color: var(--accent);
  }
`;

const Rules = styled.ul`
  margin: 0;
  padding: 0 0 0 1.2em;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;

  li {
    font-size: var(--fs-body);
    line-height: 1.6;
    color: var(--ink-soft);
  }
  li::marker { color: var(--accent); }
  strong { color: var(--ink); }
`;

export const PoliciesPage = () => (
  <Scroller>
    <Page>
      <Back href="/">← {policies.backLabel}</Back>
      <Title><HandText upper wobble={0.6}>{policies.heading}</HandText></Title>
      <Intro>{policies.intro}</Intro>
      <Updated>{policies.updated}</Updated>
      <Sections>
        {policies.sections.map((section) => (
          <Section key={section.title}>
            <SectionTitle>{section.title}</SectionTitle>
            <Rules>
              {section.items.map((item, i) => (
                <li key={i}>{item.label && <><strong>{item.label}:</strong> </>}{item.text}</li>
              ))}
            </Rules>
          </Section>
        ))}
      </Sections>
    </Page>
  </Scroller>
);

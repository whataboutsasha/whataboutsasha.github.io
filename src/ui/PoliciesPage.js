'use client'
import styled from "styled-components";
import { policies } from "@/content/site";
import { HandText } from "./HandText";
import { MOBILE } from "./primitives";

// A plain reading page with the same look as the slides: the title font for the heading,
// then each document (Terms, Cancellation, …) with its numbered parts. The text lives in
// src/content/policies.js.

// The site keeps the page itself from scrolling (the slides scroll inside their own box),
// so this page also scrolls inside its own full-screen box.
const Scroller = styled.div`
  height: 100%;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  scroll-behavior: smooth;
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
  margin: clamp(2rem, 5vw, 3.5rem) 0 clamp(1.5rem, 3vw, 2rem);
`;

const Num = styled.span`
  color: var(--accent);
  margin-right: 0.35em;
`;

// Contents: one link per document
const Contents = styled.nav`
  margin-bottom: clamp(2rem, 5vw, 3rem);

  h2 {
    font-size: var(--fs-small);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--ink-soft);
    margin-bottom: 0.6rem;
  }
  ol {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }
  a {
    font-size: var(--fs-body);
    font-weight: 700;
    line-height: 1.5;
    text-decoration: none;
  }
  a:hover span:last-child { text-decoration: underline; }
`;

const Doc = styled.section`
  padding: clamp(1.5rem, 3vw, 2.25rem) 0;
  border-top: 2px solid var(--ink);
  scroll-margin-top: 1rem;
`;

const DocTitle = styled.h2`
  font-weight: 700;
  font-size: clamp(1.35rem, 2.2vw, 1.9rem);
  line-height: 1.2;
`;

const Updated = styled.p`
  margin-top: 0.5rem;
  font-size: var(--fs-small);
  color: var(--ink-soft);
`;

const Part = styled.div`
  margin-top: clamp(1.25rem, 2.5vw, 1.75rem);
`;

const PartTitle = styled.h3`
  margin: 0 0 0.5rem;
  font-weight: 700;
  font-size: var(--fs-body);
  line-height: 1.4;
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  font-size: var(--fs-body);
  line-height: 1.6;
  color: var(--ink-soft);

  ul {
    margin: 0;
    padding: 0 0 0 1.2em;
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
  }
  li::marker { color: var(--accent); }
  strong { color: var(--ink); }
  a { color: var(--accent); font-weight: 700; }
`;

const Intro = styled.p`
  margin-top: 1rem;
  font-size: var(--fs-body);
  line-height: 1.6;
`;

// Email addresses in the text become clickable
const EMAIL = /([\w.+-]+@[\w-]+\.[\w.]+[a-z])/i;
const withLinks = (text) =>
  text.split(EMAIL).map((piece, i) => (i % 2 ? <a key={i} href={`mailto:${piece}`}>{piece}</a> : piece));

const Line = ({ item }) =>
  typeof item === 'string'
    ? withLinks(item)
    : <><strong>{item.label}</strong> {withLinks(item.text)}</>;

const Block = ({ block }) => {
  if (block.list) {
    return <ul>{block.list.map((item, i) => <li key={i}><Line item={item} /></li>)}</ul>;
  }
  return <p><Line item={block} /></p>;
};

export const PoliciesPage = () => (
  <Scroller>
    <Page>
      <Back href="/">{policies.backLabel}</Back>
      <Title><HandText upper wobble={0.6}>{policies.heading}</HandText></Title>

      <Contents aria-label={policies.contentsLabel}>
        <h2>{policies.contentsLabel}</h2>
        <ol>
          {policies.documents.map((doc) => (
            <li key={doc.id}>
              <a href={`#${doc.id}`}><Num>{doc.number}.</Num><span>{doc.title}</span></a>
            </li>
          ))}
        </ol>
      </Contents>

      {policies.documents.map((doc) => (
        <Doc key={doc.id} id={doc.id}>
          <DocTitle><Num>{doc.number}.</Num>{doc.title}</DocTitle>
          {doc.updated && <Updated>{doc.updated}</Updated>}
          {doc.intro && <Intro>{doc.intro}</Intro>}
          {doc.parts.map((part, i) => (
            <Part key={part.number || i}>
              {part.title && <PartTitle><Num>{part.number}</Num>{part.title}</PartTitle>}
              <Body>{part.body.map((block, j) => <Block key={j} block={block} />)}</Body>
            </Part>
          ))}
        </Doc>
      ))}
    </Page>
  </Scroller>
);

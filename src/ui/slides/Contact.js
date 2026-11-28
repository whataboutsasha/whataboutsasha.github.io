'use client'
import styled from "styled-components";
import { contact, links, policies } from "@/content/site";
import { SlideFrame, SlideInner, SectionHeading, ExternalButton, Reveal } from "../primitives";

const Text = styled.p`
  max-width: 36rem;
  font-size: var(--fs-large);
  line-height: 1.4;
`;

const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: clamp(1.75rem, 4vw, 3rem);

  /* Same size, mat shape and tilt as the big hero buttons (Book a Class / About) */
  > * {
    font-size: var(--fs-large);
    padding: 0.95em 1.9em;
    transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.2s;
  }
  > :nth-child(1) { border-radius: var(--shape-mat-a); transform: rotate(-1.5deg); }
  > :nth-child(2) { border-radius: var(--shape-mat-b); transform: rotate(2deg); }

  @media (hover: hover) and (pointer: fine) {
    > :hover:nth-child(n) { transform: rotate(0deg) translateY(-2px); }
  }
`;

const PoliciesLink = styled.a`
  display: inline-block;
  margin-top: clamp(1.5rem, 3vw, 2.25rem);
  font-size: var(--fs-small);
  font-weight: 700;
  color: var(--ink-soft);
`;

export const Contact = () => (
  <SlideFrame id="contact">
    <SlideInner>
      <Reveal>
        <SectionHeading wobble={0.6}>{contact.heading}</SectionHeading>
        <Text>{contact.text}</Text>
        <Buttons>
          <ExternalButton href={links.instagram}>Instagram</ExternalButton>
          <ExternalButton href={links.whatsapp} $variant="soft">WhatsApp</ExternalButton>
        </Buttons>
        <PoliciesLink href="/policies">{policies.heading}</PoliciesLink>
      </Reveal>
    </SlideInner>
  </SlideFrame>
);

import Link from 'next/link';
import { Fragment } from 'react';

/** Renders guide text, turning [words](/path) into links. Internal paths use next/link; others open in a new tab. */
export default function GuideText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, index) => {
        const match = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (!match) return <Fragment key={index}>{part}</Fragment>;
        const [, words, href] = match;
        return href.startsWith('/')
          ? <Link key={index} href={href}>{words}</Link>
          : <a key={index} href={href} target="_blank" rel="noopener">{words}</a>;
      })}
    </>
  );
}

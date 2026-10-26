import { Fragment, type ElementType } from 'react';

/**
 * Accessible split text, rendered on the server.
 * Screen readers get one clean copy (.sr-only); the visual copy is aria-hidden
 * and broken into masked words (.split__w > .split__wi) for GSAP to animate.
 */
export function SplitText({
  lines,
  as: Tag = 'span',
  className,
  id,
  manual = false,
}: {
  lines: string[];
  as?: ElementType;
  className?: string;
  id?: string;
  /** true when a section animates the words itself instead of the global reveal */
  manual?: boolean;
}) {
  return (
    <Tag className={className} id={id} data-split={manual ? 'manual' : 'auto'}>
      <span className="sr-only">{lines.join(' ')}</span>
      <span aria-hidden="true">
        {lines.map((line, i) => {
          const words = line.split(' ');
          return (
            <span className="split__line" key={i}>
              {words.map((w, j) => (
                <Fragment key={j}>
                  <span className="split__w">
                    <span className="split__wi">{w}</span>
                  </span>
                  {j < words.length - 1 ? ' ' : null}
                </Fragment>
              ))}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}

/** Per-character split for the hero display lines. */
export function SplitChars({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      {Array.from(text).map((c, i) => (
        <span className="ch" key={i}>
          {c === ' ' ? '\u00A0' : c}
        </span>
      ))}
    </span>
  );
}

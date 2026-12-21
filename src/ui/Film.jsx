import { useCallback, useEffect, useRef, useState } from 'react';
import TypedLine from './TypedLine.jsx';
import CodePanel from './CodePanel.jsx';
import { createFilmDeck } from './filmDeck.js';
import { FilmScene, CoverArt, Icon } from './FilmArt.jsx';
import { film } from '../data/profile.js';
// Still imported: film.css also carries the Nav's own [data-key='film'] rule,
// which has nothing to do with this section. Its .film-* rules are commented
// out, and as of this rewrite the markup genuinely carries none of them.
import '../film.css';

const STEPS = film.steps;

// The step names the fan faces and the kicker icons are keyed on.
const KINDS = ['read', 'found', 'fixed', 'shipped'];

// Set `hi` inside `text` in gold. Plain text when there is nothing to mark,
// so the heading's accessible name never changes shape.
function lit(text, hi, cls) {
  const at = hi ? text.indexOf(hi) : -1;
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <span className={cls}>{hi}</span>
      {text.slice(at + hi.length)}
    </>
  );
}

/**
 * The four steps as a deck of cards. Throw the top one away and the next rises.
 *
 * THE REACT BOUNDARY, stated out loud because this codebase has been bitten
 * twice by per-frame setState: `idx` is the only state and changes at most four
 * times per pass. React owns --d, data-top, inert, tabIndex, the pips, the
 * labels and the live region. filmDeck.js owns --x, --y, --r, --o and
 * data-state, none of which ever appear in a style prop -- React's style diff
 * walks only the keys it knows, so those imperative writes survive re-renders.
 *
 * The card behind rising into place is free: React changes --d from 1 to 0 and
 * the card's existing transform transition animates it. Nothing here animates
 * a promotion.
 */
export default function Film() {
  const [idx, setIdx] = useState(0);
  const stackRef = useRef(null);
  const cardRefs = useRef([]);
  const nextRef = useRef(null);
  const deckRef = useRef(null);
  // 'card' or 'button': focus only moves when the thing holding it is about to
  // stop existing, and that depends on where the dismissal came from.
  const cameFrom = useRef('button');

  const done = idx >= STEPS.length;

  // Read by the controller's callbacks, which are created once and must not
  // close over a stale idx.
  const idxRef = useRef(idx);
  idxRef.current = idx;
  const doneRef = useRef(done);
  doneRef.current = done;

  const go = useCallback((n, from) => {
    const next = Math.max(0, Math.min(STEPS.length, n));
    cameFrom.current = from;
    // Clearing the throw styles happens HERE, not inside the setIdx updater:
    // StrictMode invokes updaters twice, and an updater must stay pure.
    if (next < idxRef.current) deckRef.current?.reset(cardRefs.current[next]);
    setIdx(next);
  }, []);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return undefined;
    const deck = createFilmDeck({
      stack,
      canDrag: () => !doneRef.current,
      onDismiss: () => go(idxRef.current + 1, 'card'),
    });
    deckRef.current = deck;
    // Symmetric teardown: StrictMode mounts effects twice in dev, and without
    // this two listener sets fire and one throw advances two steps.
    return () => {
      deck.destroy();
      deckRef.current = null;
    };
  }, [go]);

  // Focus only follows when the element holding it is going away. Dismissing
  // from a button leaves focus on that button, which stays mounted; stealing it
  // there would be the bug, and it is the common path.
  useEffect(() => {
    if (cameFrom.current !== 'card') return;
    cameFrom.current = 'button';
    const target = idx >= STEPS.length ? nextRef.current : cardRefs.current[idx];
    // preventScroll is load-bearing: html has scroll-behavior: smooth, and a
    // focus-induced scroll would fight it.
    target?.focus({ preventScroll: true });
  }, [idx]);

  const onCardKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      go(idx + 1, 'card');
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      go(idx - 1, 'card');
    } else if (e.key === 'Home') {
      e.preventDefault();
      go(0, 'card');
    }
  };

  const restart = () => {
    STEPS.forEach((_, i) => deckRef.current?.reset(cardRefs.current[i]));
    go(0, 'button');
  };

  const shown = Math.min(idx + 1, STEPS.length);
  const current = STEPS[Math.min(idx, STEPS.length - 1)];

  return (
    <section className="sec sec-film" id="film">
      <div className="wrap">
        {/* Two columns: the prose on the left, the deck and its facts on the
            right. One narrow column down a 1376px wrap left ~750px empty and
            made the section 1360px tall in a 900px viewport. */}
        <div className="fs-layout">
          <div className="fs-intro">
            <TypedLine text={film.source} />
            {/* Progress sits with the prose now, under the source line, the way
                the reference lays it out. Still aria-hidden: the live region
                below the deck is what announces the step. */}
            <div className="fs-meter" data-end={done ? 'true' : undefined} aria-hidden="true">
              <span>
                <b>{done ? '04' : String(shown).padStart(2, '0')}</b> / 04
              </span>
              <ol className="fs-pips">
                {STEPS.map((s, i) => (
                  <li
                    key={s.title}
                    className="fs-pip"
                    data-state={i < idx ? 'done' : i === idx ? 'now' : undefined}
                  />
                ))}
              </ol>
              <span className="fs-meter-now">{done ? film.closing.line : current.title}</span>
            </div>
            <h2 className="h2 h2-wide">{lit(film.head, film.headHi, 'fs-head-hi')}</h2>
            {film.lede.map((p, i) => (
              <p className="lede lede-wide" key={i}>
                {p}
              </p>
            ))}
            {/* The three facts, as the row of lit icons under the prose. */}
            <ul className="fs-facts">
              {film.notes.map((n, i) => (
                <li key={n.v}>
                  <span className="fs-fact-ico">
                    <Icon name={['read', 'shield', 'code'][i] ?? 'read'} size={20} />
                  </span>
                  <span className="fs-fact-txt">
                    <b>{n.k}</b> {n.v}
                  </span>
                </li>
              ))}
            </ul>
            <p className="fs-scroll" aria-hidden="true">
              <Icon name="mouse" size={22} />
              <span>{film.scroll}</span>
            </p>
          </div>

          <div className="fs-side">
            {/* The world the deck stands in: rock, rings of light, gold dust. */}
            <FilmScene />
        {/* The only [data-reveal] in the section, and deliberately the one
            element the drag never transforms: the parity check needs every one
            of them to reach .in at opacity >= 0.9, and a transform of its own
            would compose with the cards' transforms inside it. */}
        <div className="fs-deck" data-reveal>
          <div className="fs-stack" ref={stackRef} role="group" aria-label={film.label}>
            {/* Sits in the same grid cell, behind the cards, and is simply
                uncovered as the last one leaves. `hidden`, never opacity: 0 --
                a resting zero opacity is the exact shape rm-check.mjs hunts. */}
            <div className="fs-done" hidden={!done}>
              <p className="fs-done-line">{film.closing.line}</p>
              <p className="fs-done-sub">{film.closing.sub}</p>
            </div>

            {STEPS.map((s, i) => {
              const top = i === idx;
              return (
                <article
                  key={s.title}
                  className="fs-card"
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  data-top={top ? 'true' : undefined}
                  data-gone={i < idx ? 'true' : undefined}
                  style={{ '--d': Math.max(0, i - idx) }}
                  tabIndex={top ? 0 : -1}
                  // A real boolean: React 19 omits the attribute for false, but
                  // the string "false" would activate it and silently make the
                  // whole deck unreachable.
                  inert={!top}
                  aria-labelledby={`fs-t-${i}`}
                  onKeyDown={top ? onCardKey : undefined}
                >
                  {/* What the card shows while it waits in the fan: its number,
                      its name and a drawing. Hidden once it is on top. */}
                  <div className="fs-cover" aria-hidden="true">
                    <span className="fs-cover-no">{s.no}</span>
                    <span className="fs-cover-t">{s.title}</span>
                    <CoverArt kind={KINDS[i]} />
                  </div>
                  <p className="fs-kicker">
                    <span className="fs-kicker-no">{s.no}</span>
                    <span className="fs-kicker-rule" aria-hidden="true" />
                    <span className="fs-kicker-t">{s.title}</span>
                    <Icon name={KINDS[i]} size={24} className="fs-kicker-ico" />
                  </p>
                  {/* The kicker already names the step, so the heading carries
                      the SENTENCE instead of repeating the title. Same shape as
                      the SPECTRA caption lane: kicker, then the line. */}
                  <h3 className="fs-card-title" id={`fs-t-${i}`}>
                    {lit(s.say, s.hi, 'fs-hi')}
                  </h3>
                  <figure className="fs-code" data-mark={s.mark || undefined}>
                    <figcaption className="fs-vh">{s.alt}</figcaption>
                    <CodePanel snippetKey={s.snippet} label={film.file} typing={false} />
                  </figure>
                  {s.note ? (
                    <p className="fs-code-note" data-mark={s.mark || undefined}>
                      {s.note}
                    </p>
                  ) : null}
                  {s.tip ? (
                    <p className="fs-tip">
                      <Icon name="bulb" size={22} className="fs-tip-ico" />
                      <span>{s.tip}</span>
                    </p>
                  ) : null}
                </article>
              );
            })}
          </div>

          <div className="fs-bar">
            {/* Never `disabled`: a disabled button loses focus the instant it is
                disabled, which at step 0 would dump a keyboard user to <body>
                and the top of the document. */}
            <button
              type="button"
              className="fs-step"
              aria-disabled={idx === 0 ? 'true' : undefined}
              onClick={() => idx > 0 && go(idx - 1, 'button')}
            >
              <Icon name="back" size={16} />
              Back
            </button>
            {/* Never disappears: at the end it becomes Start again. Same
                element, same ref, new label. A hidden-while-focused button is
                the other way to destroy focus. */}
            <button
              type="button"
              className="fs-step fs-step--next"
              ref={nextRef}
              onClick={done ? restart : () => go(idx + 1, 'button')}
            >
              {done ? film.closing.again : 'Next step'}
              <Icon name="next" size={16} />
            </button>
            {/* In the bar now, so it sits inside the top card with the buttons. */}
            <p className="fs-hint">
              <span>{film.hint}</span>
              <Icon name="hand" size={22} />
            </p>
          </div>

          {/* One polite region, owned by React and OUTSIDE the stack: the cards
              are inert when they are not on top, so mutations inside the stack
              are not reliably announced, and a live region wrapping the code
              block would read the snippet token by token. */}
          <p className="fs-vh" role="status" aria-live="polite">
            {done
              ? `All ${STEPS.length} steps shown. ${film.closing.line}`
              : `Step ${idx + 1} of ${STEPS.length}. ${current.title}. ${current.say}`}
          </p>
        </div>

          </div>
        </div>
      </div>
    </section>
  );
}

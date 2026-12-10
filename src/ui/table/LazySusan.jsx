/**
 * The Lazy Susan: a round wooden turntable on the Feast table, with each
 * entry's name on a plate on its slice and a brass pointer at the top.
 *
 * It knows nothing about the rules. It takes the entries (strings), which one
 * is selected (an index, or null) and whether it is spinning; whoever uses it
 * decides what those mean. When `spinning` turns on, the disc uses the given
 * lap count, resting offset and duration to land inside the selected slice.
 * The defaults are five laps, the slice centre and `--motion-spin`. Under
 * reduced motion the disc stays still and the selected slice is simply marked,
 * while the screen shows the result in words.
 *
 * Up to sixteen slices stay legible by cutting each name to what its plate
 * holds (the whole name is in the list and the result), see `susan.js`.
 */

import { useEffect, useId, useRef, useState } from 'react';
import { RADIUS, SIZE, centerOf, fitLabel, plateFor, turnFor, wedge } from './susan.js';

const MID = SIZE / 2;

/** Alternating wood tones; an odd count gets a third so the seam still shows. */
const toneOf = (index, count) => (count % 2 === 1 && count > 1 && index === count - 1 ? 2 : index % 2);

export function LazySusan({
  entries = [], selected = null, spinning = false, offset = 0.5, laps = 5, durationMs, className = '',
}) {
  const id = useId().replace(/:/g, '');
  const [turn, setTurn] = useState(0);
  const resting = useRef(0);
  const count = entries.length;
  const plate = plateFor(count);

  // A spin starts the turn from wherever the disc stopped, so it never
  // snaps back; a new list leaves the disc where it is.
  useEffect(() => {
    if (!spinning || selected === null || count === 0) return;
    resting.current = turnFor(resting.current, selected, count, { offset, laps });
    setTurn(resting.current);
  }, [spinning, selected, count, offset, laps]);

  const showPick = selected !== null && !spinning;

  return (
    <div className={`ls ${className}`.trim()} aria-hidden="true">
      {/* A round clip: a turning square would otherwise reach past the page's edge. */}
      <div className="ls-clip">
        <svg
          className={`ls-disc${spinning ? ' spinning' : ''}`}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          style={{ '--ls-turn': `${turn}deg`, '--ls-spin': durationMs === undefined ? undefined : `${durationMs}ms` }}
          focusable="false"
        >
          <defs>
            <filter id={`${id}g`} x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.02 0.3" numOctaves="2" seed="7" />
              <feColorMatrix values="0 0 0 0 .2  0 0 0 0 .12  0 0 0 0 .05  0 0 0 1.4 -.5" />
            </filter>
            <clipPath id={`${id}c`}>
              <circle cx={MID} cy={MID} r={RADIUS} />
            </clipPath>
            <clipPath id={`${id}p`}>
              <rect x={MID - plate.thick / 2} y={MID - plate.outer} width={plate.thick} height={plate.length} rx="6" />
            </clipPath>
          </defs>

          {Array.from({ length: Math.max(count, 1) }, (_, i) => (
            <path key={i} className={`ls-slice ls-tone-${toneOf(i, count)}`} d={wedge(i, Math.max(count, 1))} />
          ))}
          <rect
            x="0"
            y="0"
            width={SIZE}
            height={SIZE}
            filter={`url(#${id}g)`}
            opacity=".3"
            clipPath={`url(#${id}c)`}
            className="ls-grain"
          />

          {entries.map((text, i) => (
            <g key={i} transform={`rotate(${centerOf(i, count).toFixed(3)} ${MID} ${MID})`}>
              <rect
                className={`ls-plate${showPick && selected === i ? ' picked' : ''}`}
                x={MID - plate.thick / 2}
                y={MID - plate.outer}
                width={plate.thick}
                height={plate.length}
                rx="6"
              />
              <g clipPath={`url(#${id}p)`}>
                <text
                  className="ls-name"
                  transform={`translate(${MID} ${MID - plate.inner - 8}) rotate(-90)`}
                  fontSize={plate.font}
                  dominantBaseline="central"
                >
                  {fitLabel(text, count)}
                </text>
              </g>
            </g>
          ))}

          {showPick && <path className="ls-pick" d={wedge(selected, count, RADIUS - 3)} />}

          <circle className="ls-rim" cx={MID} cy={MID} r={RADIUS - 5} />
          <circle className="ls-inlay" cx={MID} cy={MID} r={RADIUS - 14} />
        </svg>
      </div>

      {/* The parts that never turn: the cap in the middle and the pointer. */}
      <svg className="ls-fixed" viewBox={`0 0 ${SIZE} ${SIZE}`} focusable="false">
        <circle className="ls-cap" cx={MID} cy={MID} r="22" />
        <circle className="ls-cap-dot" cx={MID} cy={MID} r="7" />
        <path className="ls-pointer" d={`M${MID - 17} 4L${MID + 17} 4L${MID} 46Z`} />
      </svg>
    </div>
  );
}

/**
 * The Lazy Susan: a round wooden turntable on the Feast table, with each
 * entry's name on a plate on its slice and a brass pointer at the top.
 *
 * It knows nothing about the rules. It takes the entries (strings), which one
 * is selected (an index, or null) and whether it is spinning; whoever uses it
 * decides what those mean and supplies the target turn and its duration.
 * The default duration is `--motion-spin`. Under
 * reduced motion the disc stays still and the selected slice is simply marked,
 * while the screen shows the result in words.
 *
 * Up to sixteen slices stay legible by cutting each name to what its plate
 * holds (the whole name is in the list and the result), see `susan.js`.
 */

import { useEffect, useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  FLICK_WINDOW_MS, RADIUS, SIZE, angleFrom, angularSpeed, centerOf,
  fitLabel, plateFor, unwrapAngle, wedge,
} from './susan.js';

const MID = SIZE / 2;
const DRAG_SLOP_PX = 5;
const FLICK_SPEED = 300; // Degrees per second over the last 80 ms.

/** Alternating wood tones; an odd count gets a third so the seam still shows. */
const toneOf = (index, count) => (count % 2 === 1 && count > 1 && index === count - 1 ? 2 : index % 2);

export function LazySusan({
  entries = [], selected = null, spinning = false, turn = 0, durationMs,
  onDragTurn, onFlick, onTransitionEnd, className = '',
}) {
  const id = useId().replace(/:/g, '');
  const [dragging, setDragging] = useState(false);
  const drag = useRef(null);
  const disc = useRef(null);
  const canDrag = Boolean(onFlick) && !spinning;
  const count = entries.length;
  const plate = plateFor(count);

  useEffect(() => {
    if (canDrag || !drag.current) return;
    const { target, pointerId } = drag.current;
    drag.current = null;
    setDragging(false);
    if (target.hasPointerCapture(pointerId)) target.releasePointerCapture(pointerId);
  }, [canDrag]);

  const startDrag = (e) => {
    if (!canDrag || drag.current || !e.isPrimary || e.button !== 0) return;
    const { currentTarget: target, pointerId, clientX: x, clientY: y, timeStamp } = e;
    const { left, top, width, height } = target.getBoundingClientRect();
    const cx = left + width / 2;
    const cy = top + height / 2;
    const angle = angleFrom(cx, cy, x, y);
    drag.current = {
      target, pointerId, x, y, cx, cy, angle, start: turn,
      moved: false, samples: [{ angle, time: timeStamp }],
      reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    };
    target.setPointerCapture(pointerId);
    setDragging(true);
  };

  const moveDrag = (e) => {
    const active = drag.current;
    if (!canDrag || active?.pointerId !== e.pointerId) return;
    const { clientX: x, clientY: y, timeStamp: time } = e;
    const { cx, cy, samples } = active;
    const angle = unwrapAngle(angleFrom(cx, cy, x, y), samples.at(-1).angle);
    samples.push({ angle, time });
    // Keep the sample just before the window, too, for cutoff interpolation.
    while (samples.length > 2 && samples[1].time <= time - FLICK_WINDOW_MS) samples.shift();

    active.moved ||= Math.hypot(x - active.x, y - active.y) >= DRAG_SLOP_PX;
    // Reduced motion still samples the pointer for speed, with the disc stationary.
    if (active.moved && !active.reduced) {
      onDragTurn?.(active.start + angle - active.angle);
    }
  };

  const endDrag = (e) => {
    const active = drag.current;
    if (active?.pointerId !== e.pointerId) return;
    const released = e.type === 'pointerup';
    if (released) flushSync(() => moveDrag(e));
    drag.current = null;
    setDragging(false);
    // A fast flick in either direction starts the same clockwise spin.
    if (released && canDrag && active.moved && Math.abs(angularSpeed(active.samples)) > FLICK_SPEED) {
      // Resolve the release transform before applying the spin transition.
      if (!active.reduced) disc.current.getBoundingClientRect();
      onFlick();
    }
  };

  const showPick = selected !== null && !spinning;

  return (
    <div className={`ls ${className}`.trim()} aria-hidden="true">
      {/* A round clip: a turning square would otherwise reach past the page's edge. */}
      <div
        className={`ls-clip${canDrag ? ' draggable' : ''}${dragging ? ' dragging' : ''}`}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
      >
        <svg
          ref={disc}
          className={`ls-disc${spinning ? ' spinning' : ''}`}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          style={{ '--ls-turn': `${turn}deg`, '--ls-spin': durationMs === undefined ? undefined : `${durationMs}ms` }}
          onTransitionEnd={onTransitionEnd}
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

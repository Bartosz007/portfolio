/**
 * SunflowerGrow — animated sunflower logo, drop-in React component.
 * No dependencies beyond React 16.8+. Pure SVG, no CSS file, no build config.
 *
 *   import SunflowerGrow from './SunflowerGrow';
 *   <SunflowerGrow style={{ maxWidth: 520 }} />
 *
 * Props are documented in README.md.
 */
import React, { useEffect, useRef, useState } from 'react';

/* ---------------------------------------------------------------- palette */

const CREAM = '#FDFBF7';
const SAGE = '#6B8E6F';
const GOLD = '#D4A574';
const BROWN = '#3D2817';
const POT = '#C49264';
const POT_RIM = '#D4A574';
const SOIL = '#3D2817';

/* ------------------------------------------------------------------ timing */

const SCENES = [
  { name: 'pot', dur: 1.6 },
  { name: 'sprout', dur: 1.6 },
  { name: 'grow', dur: 3.2 },
  { name: 'bud', dur: 1.4 },
  { name: 'bloom', dur: 2.6 },
  { name: 'settle', dur: 2.4 },
];

const CUES = {};
let _acc = 0;
for (const s of SCENES) {
  CUES[s.name] = _acc;
  _acc += s.dur;
}
export const DURATION = _acc; // 12.8s

/* ------------------------------------------------------------------ easing */

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);

const easeLinear = (x) => x;
const easeOutBack = (x) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
const easeInOutCubic = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const easeOutQuart = (x) => 1 - Math.pow(1 - x, 4);

const MOTION = { enter: easeOutBack, draw: easeInOutCubic, pop: easeOutQuart };

/** Single-segment tween: holds `from` before `start`, `to` after `end`. */
function tween(from, to, start, end, ease) {
  return (t) => {
    if (t <= start) return from;
    if (t >= end) return to;
    const k = ease((t - start) / (end - start));
    return from + (to - from) * k;
  };
}

/** Multi-keyframe map, one eased segment between each pair. */
function keys(input, output, ease) {
  return (t) => {
    if (t <= input[0]) return output[0];
    const last = input.length - 1;
    if (t >= input[last]) return output[last];
    for (let i = 0; i < last; i++) {
      if (t <= input[i + 1]) {
        const k = ease((t - input[i]) / (input[i + 1] - input[i]));
        return output[i] + (output[i + 1] - output[i]) * k;
      }
    }
    return output[last];
  };
}

/* ---------------------------------------------------------------- geometry */

const D_BACK = 'M0,-15 C4.2,-25 4.6,-36 1.4,-49 L0,-45 L-1.4,-49 C-4.6,-36 -4.2,-25 0,-15 Z';
const D_PL = 'M0,-15 C4.6,-24 5,-34 1.5,-47 L0,-43 L-1.5,-47 C-5,-34 -4.6,-24 0,-15 Z';
const D_PM = 'M0,-15 C4.4,-23 4.8,-32 1.4,-43 L0,-39.5 L-1.4,-43 C-4.8,-32 -4.4,-23 0,-15 Z';
const D_PS = 'M0,-15 C4.2,-22 4.5,-29 1.3,-38 L0,-35 L-1.3,-38 C-4.5,-29 -4.2,-22 0,-15 Z';
const D_SEP = 'M0,-12 C6,-20 6.5,-30 0,-38 C-6.5,-30 -6,-20 0,-12 Z';
const D_STEM = 'M4,86 C0,52 -2,26 1,2';
const D_COT = 'M0,1.5 C-4.5,-5.5 -12,-10 -17.5,-5 C-14,2.5 -5.5,5 0,1.5 Z';
const D_COT_RIB = 'M-1.5,0.4 C-6,-1.4 -11,-2.6 -14.6,-3.2';
const D_LEAF_L = 'M-0.5,27 C-16,16 -38,18 -46,34 C-37,52 -13,52 0,35 Z';
const D_LEAF_R = 'M2.5,54 C16,43 36,45 41,58 C35,73 16,72 4,61 Z';
const VEINS_L = ['M-2,31 C-15,31 -31,33 -42,36', 'M-10,26 L-12,32', 'M-21,25 L-24,33', 'M-32,27 L-35,35'];
const VEINS_R = ['M4,57 C15,58 28,59 37,59', 'M13,51 L14,58', 'M25,52 L26,59'];
const D_POT = 'M-27,95.5 L-21,131 Q-19.5,136 -14.5,136 L14.5,136 Q19.5,136 21,131 L27,95.5 Z';

const BACK_DEGS = [6, 30, 54, 78, 102, 126, 150, 174, 198, 222, 246, 270, 294, 318, 342];
const SEP_DEGS = [124, 152, 180, 208, 236];

const GOLD_PETALS = [];
for (let d = 0; d < 360; d += 15) {
  const m = (d / 15) % 3;
  GOLD_PETALS.push({ deg: d, d: m === 0 ? D_PL : m === 1 ? D_PS : D_PM });
}

const RING_SEEDS = [];
for (let i = 0; i < 16; i++) {
  const a = (i * 22.5 * Math.PI) / 180;
  RING_SEEDS.push({ x: 13.3 * Math.cos(a), y: 13.3 * Math.sin(a), r: 1.5, i });
}

const SPIRAL_SEEDS = [];
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
for (let i = 0; i < 27; i++) {
  const rr = 1.1 + (9.5 - 1.1) * Math.sqrt(i / 27);
  const a = i * GOLDEN_ANGLE;
  SPIRAL_SEEDS.push({ x: rr * Math.cos(a), y: rr * Math.sin(a), r: 1.25 - 0.5 * (i / 27), i });
}

/* --------------------------------------------------------- pre-built tweens */

const camScale = keys([0, CUES.sprout, CUES.grow + 0.6, CUES.bloom, CUES.settle + 0.5], [1.75, 1.7, 1.35, 1.1, 1.0], MOTION.draw);
const camFocus = keys([0, CUES.sprout, CUES.grow + 0.6, CUES.bloom, CUES.settle + 0.5], [112, 108, 78, 40, 34], MOTION.draw);
const potRise = tween(74, 0, 0.1, 1.05, MOTION.enter);
const moundIn = tween(0, 1, CUES.sprout - 0.55, CUES.sprout + 0.05, MOTION.draw);
const moundOut = tween(0, 1, CUES.sprout + 0.15, CUES.sprout + 0.75, MOTION.draw);
const stubDraw = tween(0, 0.11, CUES.sprout + 0.05, CUES.sprout + 0.85, MOTION.pop);
const stemDraw = tween(0.11, 1, CUES.grow, CUES.bud - 0.15, MOTION.draw);
const cotOpen = tween(0, 1, CUES.sprout + 0.15, CUES.sprout + 0.95, MOTION.enter);
const cotFade = tween(0, 1, CUES.grow + 0.9, CUES.grow + 1.8, MOTION.draw);
const leafRightOpen = tween(0, 1, CUES.grow + 0.8, CUES.grow + 1.75, MOTION.enter);
const leafLeftOpen = tween(0, 1, CUES.grow + 1.85, CUES.grow + 2.8, MOTION.enter);
const headRise = tween(0, 1, CUES.bud + 0.05, CUES.bud + 0.95, MOTION.enter);
const headOpen = tween(0, 1, CUES.bloom, CUES.bloom + 1.5, MOTION.draw);
const discGrow = keys([CUES.bud + 0.2, CUES.bloom, CUES.bloom + 1.4], [0.45, 0.56, 1], MOTION.draw);
const headTiltT = keys([CUES.bloom, CUES.settle], [-9, 0], MOTION.draw);
const swayRamp = tween(0, 1, CUES.grow + 0.5, CUES.bloom, MOTION.draw);
const bgDriftT = tween(0, 1, 0, DURATION, easeLinear);

function stemProgress(T) {
  if (T < CUES.sprout + 0.05) return 0;
  if (T < CUES.grow) return stubDraw(T);
  return stemDraw(T);
}

const petalScale = (T, ord, from, step) => {
  const s = from + ord * step;
  return 0.16 + 0.84 * tween(0, 1, s, s + 0.55, MOTION.enter)(T);
};

/* --------------------------------------------------------------- the frame */

function Leaf({ dPath, veins, bx, by, k, mirror }) {
  return (
    <g opacity={clamp(k * 3, 0, 1)}>
      <g transform={`translate(${bx},${by}) rotate(${((1 - k) * mirror * 34).toFixed(2)}) scale(${(0.25 + 0.75 * k).toFixed(3)}) translate(${-bx},${-by})`}>
        <path d={dPath} fill={SAGE} />
        <g fill="none" stroke={BROWN} strokeWidth="1.5" strokeLinecap="round" opacity={(clamp((k - 0.55) * 2.6, 0, 1) * 0.55).toFixed(3)}>
          {veins.map((v, i) => (
            <path key={i} d={v} />
          ))}
        </g>
      </g>
    </g>
  );
}

function Cotyledon({ spread }) {
  return (
    <g transform={`rotate(${(-74 + 40 * spread).toFixed(2)})`}>
      <path d={D_COT} fill={SAGE} />
      <path d={D_COT_RIB} fill="none" stroke={BROWN} strokeWidth="1.1" strokeLinecap="round" opacity="0.4" />
    </g>
  );
}

/** The whole composition as a pure function of authored time T (0…DURATION). */
export function SunflowerFrame({ t: T, sway = true, background = CREAM, viewBox = '-205 -82 410 230', ...rest }) {
  const camS = camScale(T);
  const cam = `translate(0, ${(33 - camS * camFocus(T)).toFixed(2)}) scale(${camS.toFixed(4)})`;

  const potY = potRise(T);
  const potSquash = 1 - 0.05 * Math.max(0, Math.sin(clamp((T - CUES.sprout) / 0.5, 0, 1) * Math.PI));
  const mound = moundIn(T) * (1 - moundOut(T));
  const p = stemProgress(T);
  const cot = cotOpen(T) * (1 - cotFade(T));
  const spread = cotOpen(T);
  const headIn = headRise(T);
  const open = headOpen(T);
  const sepScale = 0.52 + 0.48 * open;
  const discScale = discGrow(T);
  const headTilt = headTiltT(T);
  const swayDeg = (sway ? swayRamp(T) : 0) * 0.95 * Math.sin((T - CUES.grow) * 0.85);
  const drift = bgDriftT(T);

  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Sunflower growing from a pot"
      style={{ display: 'block', width: '100%', height: '100%', background }}
      {...rest}
    >
      <circle
        cx={-4 + 4 * Math.sin(drift * 1.4)}
        cy={22 + 3 * Math.cos(drift * 1.1)}
        r={76 + 4 * Math.sin(drift * 0.8)}
        fill={SAGE}
        opacity="0.09"
      />
      <g transform={cam}>
        <g transform={`rotate(${swayDeg.toFixed(3)}, 0, 88)`}>
          <ellipse cx="1" cy="138" rx="25" ry="4" fill={BROWN} opacity={(0.13 * clamp(1 - potY / 30, 0, 1)).toFixed(3)} />
          <g transform={`translate(0,${potY.toFixed(2)})`}>
            <g transform={`translate(0,136) scale(1,${potSquash.toFixed(4)}) translate(0,-136)`}>
              <path d={D_POT} fill={POT} />
              <rect x="-31" y="86" width="62" height="10" rx="3.5" fill={POT_RIM} />
            </g>

            <rect x="-25" y="86.5" width="50" height="8" rx="2" fill={SOIL} />
            <ellipse cx="1" cy={87.5 - 3.5 * mound} rx={10 * (0.5 + 0.5 * mound)} ry={3.2 * mound} fill={SOIL} opacity={mound} />

            <path
              d={D_STEM}
              pathLength="100"
              strokeDasharray="100"
              strokeDashoffset={100 - p * 100}
              opacity={p > 0.004 ? 1 : 0}
              fill="none"
              stroke={SAGE}
              strokeWidth="6.4"
              strokeLinecap="round"
            />

            <g opacity={clamp(cot * 2.2, 0, 1)} transform={`translate(2.5,77) scale(${(0.32 + 0.58 * cot).toFixed(3)})`}>
              <Cotyledon spread={spread} />
              <g transform="scale(-1,1)">
                <Cotyledon spread={spread} />
              </g>
            </g>

            <Leaf dPath={D_LEAF_R} veins={VEINS_R} bx={3} by={57} k={leafRightOpen(T)} mirror={-1} />
            <Leaf dPath={D_LEAF_L} veins={VEINS_L} bx={-1} by={31} k={leafLeftOpen(T)} mirror={1} />

            <g transform={`translate(0,-13) scale(${headIn.toFixed(4)}) rotate(${headTilt.toFixed(2)})`}>
              <g transform={`scale(${sepScale.toFixed(4)})`}>
                {SEP_DEGS.map((d) => (
                  <path key={d} d={D_SEP} fill={SAGE} transform={`rotate(${d})`} />
                ))}
              </g>
              {BACK_DEGS.map((d) => {
                const a = Math.abs(d - 6);
                const ord = Math.min(a, 360 - a) / 24;
                return <path key={'b' + d} d={D_BACK} fill={SAGE} transform={`rotate(${d}) scale(${petalScale(T, ord, CUES.bloom + 0.42, 0.055).toFixed(4)})`} />;
              })}
              {GOLD_PETALS.map((pt) => {
                const ord = Math.min(pt.deg, 360 - pt.deg) / 15;
                return <path key={'g' + pt.deg} d={pt.d} fill={GOLD} transform={`rotate(${pt.deg}) scale(${petalScale(T, ord, CUES.bloom + 0.16, 0.05).toFixed(4)})`} />;
              })}
              <circle r={16 * discScale} fill={BROWN} />
              <g fill={GOLD}>
                {SPIRAL_SEEDS.map((s) => {
                  const st = CUES.bloom + 1.0 + s.i * 0.022;
                  return <circle key={'s' + s.i} cx={s.x} cy={s.y} r={s.r * tween(0, 1, st, st + 0.32, MOTION.pop)(T)} />;
                })}
                {RING_SEEDS.map((s) => {
                  const st = CUES.bloom + 1.45 + s.i * 0.024;
                  return <circle key={'r' + s.i} cx={s.x} cy={s.y} r={s.r * tween(0, 1, st, st + 0.3, MOTION.pop)(T)} />;
                })}
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ player */

export default function SunflowerGrow({
  autoplay = true,
  playOnView = true,
  loop = false,
  speed = 1,
  delay = 0,
  sway = true,
  background = CREAM,
  respectReducedMotion = true,
  onComplete,
  className,
  style,
  ...rest
}) {
  const hostRef = useRef(null);
  const [t, setT] = useState(0);
  const [armed, setArmed] = useState(autoplay && !playOnView);
  const doneRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const reduced =
    respectReducedMotion &&
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // start when the element scrolls into view
  useEffect(() => {
    if (!autoplay || !playOnView || armed) return undefined;
    const node = hostRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setArmed(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setArmed(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [autoplay, playOnView, armed]);

  // the clock
  useEffect(() => {
    if (!armed || reduced) return undefined;
    let raf = 0;
    let t0 = 0;
    const step = (now) => {
      if (!t0) t0 = now;
      const elapsed = ((now - t0) / 1000 - delay) * speed;
      if (elapsed >= DURATION) {
        if (loop) {
          t0 = now;
          setT(0);
        } else {
          setT(DURATION);
          if (!doneRef.current) {
            doneRef.current = true;
            if (onCompleteRef.current) onCompleteRef.current();
          }
          return;
        }
      } else {
        setT(Math.max(0, elapsed));
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [armed, reduced, speed, delay, loop]);

  return (
    <div
      ref={hostRef}
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '410 / 230',
        ...style,
      }}
    >
      <SunflowerFrame t={reduced ? DURATION : t} sway={sway && !reduced} background={background} {...rest} />
    </div>
  );
}

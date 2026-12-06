# SunflowerGrow — animated logo for React

One file, no dependencies beyond React 16.8+. Pure inline SVG, no CSS file, no build config, no icon font.

## Install

Copy `SunflowerGrow.jsx` (and `SunflowerGrow.d.ts` if you use TypeScript) into your project, e.g. `src/components/`.

```jsx
import SunflowerGrow from './components/SunflowerGrow';

export default function Hero() {
  return (
    <div style={{ maxWidth: 560 }}>
      <SunflowerGrow background="transparent" />
    </div>
  );
}
```

The component fills its parent's width and keeps a 410:230 ratio. Give the wrapper a width; don't set a height.

## Props

| Prop | Default | What it does |
| --- | --- | --- |
| `autoplay` | `true` | Run the animation at all. `false` holds frame 0. |
| `playOnView` | `true` | Waits until the element is 35% visible, then starts once. |
| `loop` | `false` | Restart when finished. Default holds the finished mark. |
| `speed` | `1` | Playback rate. `1.4` is a good value for a page loader. |
| `delay` | `0` | Seconds to wait after arming. |
| `sway` | `true` | Gentle sway of the grown plant. |
| `background` | `'#FDFBF7'` | SVG background fill. Use `'transparent'` to sit on your own page colour. |
| `respectReducedMotion` | `true` | Renders the final frame instead of animating when the OS asks for reduced motion. |
| `onComplete` | — | Called once when the animation finishes. |
| `className`, `style` | — | Applied to the wrapper `<div>`. |

`DURATION` (12.8) is exported if you need to time something against it.

## Driving it yourself

`SunflowerFrame` is the composition as a pure function of time — no clock, no state. Use it to scrub, to sync with scroll, or to hand frames to a video encoder.

```jsx
import { SunflowerFrame, DURATION } from './components/SunflowerGrow';

// scroll-linked growth
<SunflowerFrame t={scrollProgress * DURATION} sway={false} />
```

Every frame is deterministic: the same `t` always renders the same picture.

## Timeline

| Section | Starts | Length | What happens |
| --- | --- | --- | --- |
| `pot` | 0.0 | 1.6 | The pot rises into frame, soil starts to stir |
| `sprout` | 1.6 | 1.6 | A sprout breaks through, two cotyledons unfold |
| `grow` | 3.2 | 3.2 | The stem draws upward, both leaves unfurl |
| `bud` | 6.4 | 1.4 | A green bud forms at the tip |
| `bloom` | 7.8 | 2.6 | Petals open symmetrically, the seed head fills |
| `settle` | 10.4 | 2.4 | The mark settles and sways |

To retime a section, edit its `dur` in the `SCENES` array at the top of the file — the cue table and every tween derive from it.

## Static marks

The finished logo is also available as plain SVG files (no React needed) in the project's `svg/` folder:

- `full.svg` — full colour mark
- `head.svg` — flower head only
- `head-simple.svg` — simplified, for smaller sizes
- `favicon.svg` — 12 petals, for 16–24px
- `full-brown.svg` / `full-cream.svg` — one-colour versions

A good pairing: `SunflowerGrow` in the hero, `favicon.svg` as the favicon, `head.svg` in the nav bar.

## Colours

```
cream  #FDFBF7   sage  #6B8E6F
gold   #D4A574   brown #3D2817
pot    #C49264 (body) / #D4A574 (rim)
```

They are constants at the top of `SunflowerGrow.jsx` — change them there and the whole animation follows.

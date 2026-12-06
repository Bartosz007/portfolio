declare module '*/SunflowerGrow' {
  import * as React from 'react';

  export const DURATION: number;

  export interface SunflowerFrameProps extends React.SVGProps<SVGSVGElement> {
    /** Authored time in seconds, 0…DURATION. */
    t: number;
    sway?: boolean;
    background?: string;
    viewBox?: string;
  }

  /** The composition as a pure function of time — drive it from your own clock. */
  export const SunflowerFrame: React.FC<SunflowerFrameProps>;

  export interface SunflowerGrowProps {
    /** Run the animation at all. Default true. */
    autoplay?: boolean;
    /** Wait until the element is 35% visible before starting. Default true. */
    playOnView?: boolean;
    /** Restart when finished. Default false (holds the final mark). */
    loop?: boolean;
    /** Playback rate multiplier. Default 1. */
    speed?: number;
    /** Seconds to wait after arming before the first frame. Default 0. */
    delay?: number;
    /** Gentle sway of the grown plant. Default true. */
    sway?: boolean;
    /** SVG background fill. Default '#FDFBF7'. Pass 'transparent' to sit on your own page. */
    background?: string;
    /** Show the final frame instead of animating when the OS asks for reduced motion. Default true. */
    respectReducedMotion?: boolean;
    onComplete?: () => void;
    className?: string;
    style?: React.CSSProperties;
  }

  const SunflowerGrow: React.FC<SunflowerGrowProps>;
  export default SunflowerGrow;
}

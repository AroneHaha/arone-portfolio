import type { CSSProperties, ElementType, JSX, ReactNode } from "react";

// Types for the React Bits JS component (props table from reactbits.dev, plus our `idle` and `trigger`).
export interface StarBorderProps {
  as?: ElementType;
  children?: ReactNode;
  color?: string;
  trailColor?: string;
  duration?: number;
  direction?: "clockwise" | "counterclockwise";
  stars?: number;
  trailLength?: number;
  thickness?: number;
  radius?: number;
  glow?: number;
  sparkle?: boolean;
  hover?: "lap" | "brighten" | "reveal" | "none";
  clickPulse?: boolean;
  theme?: "dark" | "light";
  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;
  /** "hidden": no endless cruise; the light only shows while it laps. */
  idle?: "cruise" | "hidden";
  /** Each new non-zero value sends the light once around the border. */
  trigger?: number;
  className?: string;
  style?: CSSProperties;
  id?: string;
}

declare function StarBorder(props: StarBorderProps): JSX.Element;
export default StarBorder;

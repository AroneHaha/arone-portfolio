import type { CSSProperties, JSX } from "react";

// Types for the React Bits JS component (props table from reactbits.dev, plus our `inset`).
export interface TechTextProps {
  text?: string;
  fontFamily?: string;
  fontWeight?: number;
  fontSize?: number;
  letterSpacing?: number;
  align?: "left" | "center" | "right";
  color?: string;
  accentColor?: string;
  reveal?: "area" | "letter" | "off";
  reach?: number;
  softness?: number;
  dashLength?: number;
  dashGap?: number;
  lineStyle?: "dashed" | "solid";
  strokeWidth?: number;
  specks?: number;
  selection?: boolean;
  labels?: boolean;
  draggable?: boolean;
  bounce?: number;
  clickKick?: boolean;
  intro?: "none" | "type" | "assemble" | "metrics";
  introDuration?: number;
  guides?: boolean;
  sweep?: boolean;
  speed?: number;
  /** Fixed side margin in px; also places the baseline like CSS so the text lines up with real text. */
  inset?: number | null;
  className?: string;
  style?: CSSProperties;
}

declare function TechText(props: TechTextProps): JSX.Element;
export default TechText;

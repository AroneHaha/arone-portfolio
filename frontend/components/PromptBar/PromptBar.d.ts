import type { JSX, ReactNode } from "react";

// Types for the React Bits JS component (props from its source).
type Item = { key: string; name: string; description?: string; icon?: unknown; attach?: boolean };

export interface PromptBarProps {
  placeholder?: string;
  sources?: Item[];
  commands?: Item[];
  models?: { key: string; name: string; tag?: string }[];
  defaultModel?: string;
  efforts?: string[];
  defaultEffort?: string;
  onEffortChange?: (effort: string) => void;
  busy?: boolean;
  onSend?: (text: string, meta: { attachments: string[]; model?: unknown; effort: string }) => void;
  onStop?: () => void;
  onAttach?: () => void;
  onDictate?: () => void;
  background?: string;
  color?: string;
  menuBackground?: string;
  sparkColor?: string;
  sparkBoost?: number;
  width?: number;
  radius?: number;
  maxRows?: number;
  morphDuration?: number;
  squash?: number;
  tilt?: number;
  pressScale?: number;
  className?: string;
  children?: ReactNode;
}

export default function PromptBar(props: PromptBarProps): JSX.Element;

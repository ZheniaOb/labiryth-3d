import type { Tilt } from "./physics";
import { MAX_TILT } from "./config";

export type Orientation = { beta: number; gamma: number };

function clampTilt(value: number): number {
  return Math.max(Math.min(value, MAX_TILT), -MAX_TILT);
}

export function phoneTilt(base: Orientation, now: Orientation): Tilt {
  const x = clampTilt(base.beta - now.beta);
  const y = clampTilt(now.gamma - base.gamma);

  return { x, y };
}

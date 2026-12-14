import type { Point } from "./maze";
import { ROLL_SPEED } from "./config";

export type Tilt = { x: number; y: number };

export function stepBall(ball: Point, tilt: Tilt, dt: number): Point {
  const x = ball.x + tilt.y * ROLL_SPEED * dt;
  const y = ball.y - tilt.x * ROLL_SPEED * dt;

  return { x, y };
}

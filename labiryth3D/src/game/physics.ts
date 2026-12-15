import { isWall, pxToCell, type Point } from "./maze";
import { ROLL_SPEED, BALL_R } from "./config";

export type Tilt = { x: number; y: number };

export function stepBall(ball: Point, tilt: Tilt, dt: number): Point {
  const x = ball.x + tilt.y * ROLL_SPEED * dt;
  const y = ball.y - tilt.x * ROLL_SPEED * dt;

  return { x, y };
}

export function hitsWall(rows: string[], p: Point): boolean {
  const topLeft = pxToCell({
    x: p.x - BALL_R,
    y: p.y - BALL_R,
  });

  const topRight = pxToCell({
    x: p.x + BALL_R,
    y: p.y - BALL_R,
  });

  const bottomLeft = pxToCell({
    x: p.x - BALL_R,
    y: p.y + BALL_R,
  });

  const bottomRight = pxToCell({
    x: p.x + BALL_R,
    y: p.y + BALL_R,
  });

  return (
    isWall(rows, topLeft.x, topLeft.y) ||
    isWall(rows, topRight.x, topRight.y) ||
    isWall(rows, bottomLeft.x, bottomLeft.y) ||
    isWall(rows, bottomRight.x, bottomRight.y)
  );
}


export function moveBall(rows: string[], ball: Point, tilt: Tilt, dt: number): Point {
  const next = stepBall(ball, tilt, dt);

  const x = hitsWall(rows, { x: next.x, y: ball.y }) ? ball.x : next.x
  const y = hitsWall(rows, { x: x, y: next.y }) ? ball.y : next.y

  return { x, y };
}

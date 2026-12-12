import { BALL_R } from "../game/config";

type GameBallProps = { x: number; y: number };

export function GameBall({ x, y }: GameBallProps) {
  return (
    <div
      style={{
        left: x - BALL_R,
        top: y - BALL_R,
        width: BALL_R * 2,
        height: BALL_R * 2,
        borderRadius: "50%",
        background: "#ff5a1f",
        position: "absolute",
        transform: `translateZ(${BALL_R}px)`,
      }}
    ></div>
  );
}

import { CELL } from "../game/config";
import { cellToPx } from "../game/maze";
type MazeWallProps = { x: number; y: number };

export function MazeWall({ x, y }: MazeWallProps) {
 const {left,top} = cellToPx({x,y});

  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width: CELL,
        height: CELL,
        background: "#222",
      }}
    ></div>
  );
}

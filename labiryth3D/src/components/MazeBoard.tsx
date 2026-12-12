import { CELL } from "../game/config";
import { MazeWall } from "./MazeWall";
import { findWalls, findChar, cellToPx } from "../game/maze";

type MazeBoardProps = { rows: string[] };

export function MazeBoard({ rows }: MazeBoardProps) {
  const blockWidth = rows[0].length * CELL;
  const blockHeight = rows.length * CELL;

  const walls = findWalls(rows);
  const exit = findChar(rows, "E");

  return (
    <div
      style={{
        width: blockWidth,
        height: blockHeight,
        background: "white",
        position: "relative",
      }}
    >
      {walls.map((w) => (
        <MazeWall key={`${w.x}: ${w.y}`} x={w.x} y={w.y} />
      ))}

      {exit && (
        <div
          style={{
            position: "absolute",
            width: CELL,
            ...cellToPx(exit),
            height: CELL,
            border: '4px solid #ff5a1f',
            borderRadius: '50%',
            boxSizing: 'border-box'
          }}
        />
      )}
    </div>
  );
}

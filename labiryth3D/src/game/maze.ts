import { CELL } from "./config";


export type Cell = { x: number; y: number };

export function findChar(rows: string[], ch: string): Cell | null {
  for (let y = 0; y < rows.length; y++) {
    for (let x = 0; x < rows[y].length; x++) {
      if (ch === rows[y][x]) {
        return { x, y };
      }
    }
  }
  return null;
}

export function isWall(rows: string[], x: number, y: number): boolean {
  if (y < 0 || y >= rows.length) {
    return true;
  }
  if (x < 0 || x >= rows[y].length) {
    return true;
  }
  return rows[y][x] === "#";
}

export function findWalls(rows: string[]): Cell[] {
  const walls: Cell[] = [];
  for (let y = 0; y < rows.length; y++) {
    for (let x = 0; x < rows[y].length; x++) {
      if (rows[y][x] === "#") {
        walls.push({ x, y });
      }
    }
  }
  return walls;
}

export function cellToPx(c: Cell): { left: number; top: number } {
  const left = c.x * CELL;
  const top = c.y * CELL;

  return { left, top };
}

import { CELL } from "./config";

export type Cell = { x: number; y: number };

export type PxPos = { left: number; top: number };

export type Faces = { n: boolean; s: boolean; w: boolean; e: boolean };

export type Point = { x: number; y: number };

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

export function wallFaces(rows: string[], x: number, y: number): Faces {
  return {
    n: !isWall(rows, x, y - 1),
    s: !isWall(rows, x, y + 1),
    w: !isWall(rows, x - 1, y),
    e: !isWall(rows, x + 1, y),
  };
}

export function cellToPx(c: Cell): PxPos {
  const left = c.x * CELL;
  const top = c.y * CELL;

  return { left, top };
}

export function cellCenter(c: Cell): Point {
  const x = c.x * CELL + CELL / 2;
  const y = c.y * CELL + CELL / 2;

  return { x, y };
}

export function pxToCell(p: Point): Cell {
  const x = Math.floor(p.x / CELL);
  const y = Math.floor(p.y / CELL);

  return { x, y };
}

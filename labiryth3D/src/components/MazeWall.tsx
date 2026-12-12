import { CELL, WALL_H } from "../game/config";
import { cellToPx, type Faces } from "../game/maze";
import type { CSSProperties } from "react";

type MazeWallProps = { x: number; y: number; faces: Faces };

const baseWallStyleForSAndN: CSSProperties = {
  position: "absolute",
  left: 0,
  width: CELL,
  height: WALL_H,
  transformOrigin: "top",
  transform: "rotateX(90deg)",
};

const baseWallStyleForWAndE: CSSProperties = {
  position: "absolute",
  top: 0,
  width: WALL_H,
  height: CELL,
  transformOrigin: "left",
  transform: "rotateY(-90deg)",
};

export function MazeWall({ x, y, faces }: MazeWallProps) {
  const { left, top } = cellToPx({ x, y });


  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width: CELL,
        height: CELL,
        transformStyle: "preserve-3d",
      }}
    >
      {faces.s && (
        <div
          style={{
            ...baseWallStyleForSAndN,
            top: CELL,
            background: "#4a4a46",
          }}
        ></div>
      )}
      {faces.n && (
        <div
          style={{
            ...baseWallStyleForSAndN,
            top: 0,
            background: "#33332f",
          }}
        ></div>
      )}
      {faces.w && (
        <div
          style={{
            ...baseWallStyleForWAndE,
            left: 0,
            background: "#33332f",
  
          }}
        ></div>
      )}
      {faces.e && (
        <div
          style={{
            ...baseWallStyleForWAndE,
            left: CELL,
            background: "#33332f",
          }}
        ></div>
      )}
      <div
        style={{
          width: `100%`,
          height: `100%`,
          background: "#222",
          transform: `translateZ(${WALL_H}px)`,
        }}
      ></div>
    </div>
  );
}

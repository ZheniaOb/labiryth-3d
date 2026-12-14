import { LEVELS } from "./game/levels.ts";
import { findChar, cellCenter } from "./game/maze.ts";
import { MazeBoard } from "./components/MazeBoard.tsx";
import { useState, useEffect, useRef } from "react";
import { MAX_TILT } from "./game/config.ts";
import { stepBall } from "./game/physics.ts";

function App() {
  const start = findChar(LEVELS[0].rows, "S");
  const [ball, setBall] = useState(cellCenter(start ?? { x: 1, y: 1 }));
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [fps, setFps] = useState(0);
  const tiltRef = useRef(tilt);

  useEffect(() => {
    tiltRef.current = tilt;
  }, [tilt]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") {
        setTilt((prev) => ({ ...prev, y: -MAX_TILT }));
      }

      if (e.key === "ArrowRight") {
        setTilt((prev) => ({ ...prev, y: MAX_TILT }));
      }

      if (e.key === "ArrowDown") {
        setTilt((prev) => ({ ...prev, x: -MAX_TILT }));
      }

      if (e.key === "ArrowUp") {
        setTilt((prev) => ({ ...prev, x: MAX_TILT }));
      }
    }

    function onKeyUp(e: KeyboardEvent) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        setTilt((prev) => ({ ...prev, y: 0 }));
      }

      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        setTilt((prev) => ({ ...prev, x: 0 }));
      }
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  useEffect(() => {
    let last = performance.now();

    function frame(now: number) {
      const dt = (now - last) / 1000;
      setBall((prev) => stepBall(prev, tiltRef.current, dt));
      last = now;
      setFps(Math.round(1 / dt));
      id = requestAnimationFrame(frame);
    }

    let id = requestAnimationFrame(frame);

    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <>
      <h1>Labirynt 3D</h1>
      <h2>{LEVELS[0].name}</h2>
      <p>
        {start
          ? `pozycja początkowa ${start.x},${start.y}`
          : `nie ma pozycji początkowej`}
      </p>
      <p>Fps: {fps}</p>
      <div
        style={{ perspective: 1000, display: "flex", justifyContent: "center" }}
      >
        <MazeBoard rows={LEVELS[0].rows} ball={ball} tilt={tilt} />
      </div>
    </>
  );
}

export default App;

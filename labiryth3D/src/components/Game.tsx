import { LEVELS, type Level } from "../game/levels";
import { findChar, cellCenter, pxToCell } from "../game/maze.ts";
import { MazeBoard } from "./MazeBoard.tsx";
import { useState, useEffect, useRef } from "react";
import { MAX_TILT } from "../game/config.ts";
import { moveBall } from "../game/physics.ts";
import { Link } from "react-router";
import { useAppDispatch, useAppSelector } from "../store/store.ts";
import { levelFinished } from "../store/recordsSlice.ts";
import { formatRecord } from "../game/format.ts";
import { socketUrl, ROOM_ID, parseTilt} from "../net/room.ts";

type GameProps = { level: Level; levelNumber: number };

export function Game({ level, levelNumber }: GameProps) {
  const start = findChar(level.rows, "S");
  const exit = findChar(level.rows, "E");
  const startPx = cellCenter(start ?? { x: 1, y: 1 });
  const dispatch = useAppDispatch();
  const record = useAppSelector((state) => state.records.best[level.name]);

  const [ball, setBall] = useState(startPx);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [fps, setFps] = useState(0);
  const [time, setTime] = useState(0);
  const [phoneConnected, setPhoneConnected] = useState(false);
  const tiltRef = useRef(tilt);

  const ballCell = pxToCell(ball);
  const won = exit !== null && ballCell.x === exit.x && ballCell.y === exit.y;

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

    if (won) {
      return;
    }

    function frame(now: number) {
      // const dt = (now - last) / 1000;
      const dt = Math.min((now - last) / 1000, 0.05);
      setTime((t) => t + dt);
      setBall((prev) => moveBall(level.rows, prev, tiltRef.current, dt));
      last = now;
      setFps(Math.round(1 / dt));
      id = requestAnimationFrame(frame);
    }

    let id = requestAnimationFrame(frame);

    return () => cancelAnimationFrame(id);
  }, [won, level.rows]);

  useEffect(() => {
    if (won) {
      dispatch(levelFinished({ levelName: level.name, time }));
    }
  }, [won, time, dispatch, level.name]);

  useEffect(() => {
    const socket = new WebSocket(socketUrl(ROOM_ID));

    socket.onmessage = (e) => {
      
      const message = parseTilt(String(e.data))

      if(message !== null) {
        setTilt(message);
        setPhoneConnected(true);
      }
    };

    return () => socket.close();
  }, []);

  return (
    <>
      <h1>Labirynt 3D</h1>
      <h2>{level.name}</h2>
      <p>{phoneConnected ? 'Telefon połączony' : `Telefon: otwórz /controller/${ROOM_ID}`}</p>
      <p>
        {start
          ? `pozycja początkowa ${start.x},${start.y}`
          : `nie ma pozycji początkowej`}
      </p>
      <p>
        time: {time.toFixed(1)} s --- fps:{fps}
      </p>
      {won && (
        <div>
          <h2>Meta!</h2>
          <Link to={`/`}>Home</Link>
          {" · · · "}
          {LEVELS.length > levelNumber && (
            <Link to={`/game/${levelNumber + 1}`}>Następny poziom</Link>
          )}

          <p>time: {time.toFixed(1)} s</p>
          <p>{record === time ? "Nowy rekord!" : formatRecord(record)}</p>
          <button
            onClick={() => {
              setBall(startPx);
              setTime(0);
            }}
          >
            Jeszcze raz
          </button>
        </div>
      )}
      <div
        style={{ perspective: 1000, display: "flex", justifyContent: "center" }}
      >
        <MazeBoard rows={level.rows} ball={ball} tilt={tilt} />
      </div>
    </>
  );
}

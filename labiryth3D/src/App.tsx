import { LEVELS } from "./game/levels.ts";
import { findChar } from "./game/maze.ts";
import { MazeBoard } from "./components/MazeBoard.tsx";

function App() {
  const start = findChar(LEVELS[0].rows, "S");

  return (
    <>
      <h1>Labirynt 3D</h1>
      <h2>{LEVELS[0].name}</h2>
      <p>
        {start
          ? `pozycja początkowa ${start.x},${start.y}`
          : `nie ma pozycji początkowej`}
      </p>
      <div
        style={{ perspective: 1000, display: "flex", justifyContent: "center" }}
      >
        <MazeBoard rows={LEVELS[0].rows} tilt={{ x: 30, y: 0 }} />
      </div>
    </>
  );
}

export default App;

import { LEVELS } from "../game/levels";
import { Link } from "react-router";

export function HomePage() {
  return (
    <div>
      <h1>Labirynt 3D</h1>
      {LEVELS.map((level, i) => (
        <Link key={level.name} to={`/game/${i + 1}`}>
          {level.name} · {level.difficulty}/4 · {level.par} s{" "}
        </Link>
      ))}
    </div>
  );
}

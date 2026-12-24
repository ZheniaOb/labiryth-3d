import { LEVELS } from "../game/levels";
import { Link } from "react-router";
import { useAppSelector } from "../store/store";
import { formatRecord } from "../game/format";
import { RoomQr } from "../components/RoomQr";

export function HomePage() {

  const best = useAppSelector((state) => state.records.best);
 
  return (
    <div>
      <h1>Labirynt 3D</h1>
      {LEVELS.map((level, i) => (
        <Link key={level.name} to={`/game/${i + 1}`}>
         <p> {level.name} · {level.difficulty}/4 · {level.par} s{" "}  · {formatRecord(best[level.name])} </p>
        </Link>
      ))}
      <RoomQr/>
    </div>
  );
}

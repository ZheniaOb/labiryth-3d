import { useParams, Navigate } from "react-router";
import { LEVELS } from "../game/levels";
import { Game } from "../components/Game";

export function GamePage() {
  const { levelId } = useParams();
  const level = LEVELS.find((_, i) => String(i + 1) === levelId);

  if (!level) {
    return <Navigate to="/" />;
  }

  return <Game key={levelId} level={level} levelNumber={Number(levelId)} />;
}

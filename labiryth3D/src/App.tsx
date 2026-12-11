import {LEVELS} from './game/levels.ts'
import { findChar} from './game/maze.ts'
import { MazeBoard } from './components/MazeBoard.tsx'
function App() {
 
  const start = findChar(LEVELS[0].rows, 'S')
  return (
    <>
    <h1>Labirynt 3D</h1>
    <h2>{LEVELS[0].name}</h2>
    <p>{start ? 
    `pozycja początkowa ${start.x},${start.y}` 
    : `nie ma pozycji początkowej`}
    </p>
    <MazeBoard rows={LEVELS[0].rows}/>
    </>
  )
}

export default App

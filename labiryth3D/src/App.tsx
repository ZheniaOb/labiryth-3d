import { Route, Routes } from "react-router";
import { GamePage } from "./pages/GamePage";
import { HomePage } from "./pages/HomePage";
import { ControllerPage } from "./pages/ControllerPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/game/:levelId" element={<GamePage />} />
      <Route path="/controller/:roomId" element={<ControllerPage />} />
     
    </Routes>
  );
}

export default App;
